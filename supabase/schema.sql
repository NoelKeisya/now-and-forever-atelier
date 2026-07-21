-- ============================================
-- SCHEMA: Production House Booking System
-- Jalankan di Supabase SQL Editor
-- ============================================

create extension if not exists "uuid-ossp";

-- Tabel paket harga (dibuat DULUAN, karena bookings punya foreign key ke sini)
create table if not exists packages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  price numeric not null,
  description text not null,
  features text[] not null default '{}',
  is_popular boolean not null default false
);

-- Tabel booking
create table if not exists bookings (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  whatsapp_number text not null,
  email text,
  event_type text not null,
  event_location text not null,
  event_date date not null,
  event_time time not null,
  notes text,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'cancelled')),
  package_id uuid references packages(id),
  created_at timestamptz not null default now()
);

-- Tabel testimoni
create table if not exists testimonials (
  id uuid primary key default uuid_generate_v4(),
  client_name text not null,
  event_type text not null,
  message text not null,
  rating int not null default 5 check (rating between 1 and 5),
  photo_url text
);

-- Index untuk query kalender per tanggal
create index if not exists idx_bookings_event_date on bookings (event_date);

-- ============================================
-- ROW LEVEL SECURITY
-- ============================================
alter table bookings enable row level security;
alter table packages enable row level security;
alter table testimonials enable row level security;

-- Publik boleh insert booking baru (dari form website)
create policy "Public can insert booking"
  on bookings for insert
  to anon
  with check (true);

-- Publik boleh baca tanggal + status saja (untuk kalender) — lihat view di bawah
create policy "Public can read packages"
  on packages for select
  to anon
  using (true);

create policy "Public can read testimonials"
  on testimonials for select
  to anon
  using (true);

-- ============================================
-- VIEW: hanya expose event_date & status ke publik
-- (agar data pribadi klien lain tidak bocor ke kalender)
-- ============================================
create or replace view booking_availability as
select event_date, status
from bookings
where status in ('pending', 'confirmed');

grant select on booking_availability to anon;

-- ============================================
-- FITUR: EDITING QUEUE TRACKER
-- ============================================

create table if not exists editing_queue (
  id uuid primary key default uuid_generate_v4(),
  invoice text not null unique,
  nama_client text not null,
  whatsapp_number text,
  jenis text not null, -- Wedding, Graduation, Event, Commercial, Aftermovie, dst (dipakai juga untuk filter)
  kategori text not null check (kategori in ('photo', 'video')),
  tanggal_acara date,
  status text not null default 'menunggu'
    check (status in ('menunggu', 'editing', 'color_grading', 'revisi', 'rendering', 'siap_dikirim')),
  progress int not null default 0 check (progress between 0 and 100),
  steps jsonb not null default '[]'::jsonb, -- contoh: [{"label":"Backup Data","done":true}, ...]
  estimasi_selesai date,
  completed_at timestamptz,
  is_priority boolean not null default false,
  is_express boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_editing_queue_kategori on editing_queue (kategori);
create index if not exists idx_editing_queue_status on editing_queue (status);
create index if not exists idx_editing_queue_invoice on editing_queue (invoice);

alter table editing_queue enable row level security;

-- Publik hanya boleh membaca (read-only) — untuk board status & pencarian invoice.
create policy "Public can read editing queue"
  on editing_queue for select
  to anon
  using (true);

-- ============================================
-- ROLE-BASED ACCESS CONTROL (Supabase Auth)
-- Super Admin > Admin > Editor
-- ============================================

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'editor' check (role in ('super_admin', 'admin', 'editor')),
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;

-- Trigger: setiap kali ada user Auth baru (dibuat manual lewat Supabase Dashboard →
-- Authentication → Users), otomatis dibikinkan baris profile dengan role default 'editor'.
-- Setelah itu, upgrade role akun pertama jadi 'super_admin' lewat SQL Editor:
--   update profiles set role = 'super_admin' where id = 'uuid-user-tsb';
create or replace function handle_new_auth_user()
returns trigger
language plpgsql
security definer
as $$
begin
  insert into profiles (id, full_name, role)
  values (new.id, new.raw_user_meta_data->>'full_name', 'editor');
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_auth_user();

-- Helper function: ambil role user yang sedang login. Dipakai di RLS policy manapun.
create or replace function get_user_role()
returns text
language sql
security definer
stable
as $$
  select role from profiles where id = auth.uid();
$$;

create policy "Users can read own profile"
  on profiles for select
  to authenticated
  using (id = auth.uid());

create policy "Super admin can read all profiles"
  on profiles for select
  to authenticated
  using (get_user_role() = 'super_admin');

create policy "Super admin can update profiles"
  on profiles for update
  to authenticated
  using (get_user_role() = 'super_admin');

-- ===== editing_queue: staff (login) boleh kelola, sesuai role =====
-- Editor hanya boleh UPDATE progress (tidak insert/delete project baru).
-- Admin & Super Admin boleh penuh (insert/update/delete).

create policy "Admin can insert editing queue"
  on editing_queue for insert
  to authenticated
  with check (get_user_role() in ('super_admin', 'admin'));

create policy "Staff can update editing queue"
  on editing_queue for update
  to authenticated
  using (get_user_role() in ('super_admin', 'admin', 'editor'))
  with check (get_user_role() in ('super_admin', 'admin', 'editor'));

create policy "Admin can delete editing queue"
  on editing_queue for delete
  to authenticated
  using (get_user_role() in ('super_admin', 'admin'));

-- ===== bookings: staff boleh baca & kelola (untuk dashboard Booking Management) =====

create policy "Staff can read all bookings"
  on bookings for select
  to authenticated
  using (get_user_role() in ('super_admin', 'admin', 'editor'));

create policy "Admin can update bookings"
  on bookings for update
  to authenticated
  using (get_user_role() in ('super_admin', 'admin'))
  with check (get_user_role() in ('super_admin', 'admin'));

create policy "Admin can delete bookings"
  on bookings for delete
  to authenticated
  using (get_user_role() in ('super_admin', 'admin'));

-- Aktifkan Supabase Realtime untuk tabel ini agar perubahan admin
-- (tambah/edit/hapus/ubah progress) langsung terpantul ke client tanpa refresh.
alter publication supabase_realtime add table editing_queue;
