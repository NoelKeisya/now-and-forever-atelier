# NFA Production — Website Photo & Video Production House

Website portfolio & booking untuk NFA Production. Dibangun dengan Next.js (App Router), Tailwind CSS, Supabase, FullCalendar, dan Framer Motion.

## ✨ Fitur

- Hero section dengan video background cinematic fullscreen
- Navbar sticky dengan glassmorphism
- Portfolio foto (filter kategori) & video showreel (modal player)
- Paket harga (3 tier, highlight populer)
- **Kalender booking realtime** — status Available (hijau) / Pending (kuning) / Full Booked (merah)
- Form booking lengkap dengan validasi, insert ke Supabase, auto-redirect ke WhatsApp
- Testimoni klien, FAQ accordion, Contact section
- **Status Editing realtime** — client bisa pantau progress editing foto & video tanpa WhatsApp admin, lengkap dengan pencarian invoice, filter, dan admin panel
- Fully responsive (mobile-first), dark mode, aksesibel

## 🧱 Tech Stack

| Layer | Teknologi |
|---|---|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Database | Supabase (Postgres) |
| Kalender | FullCalendar (React) |
| Animasi | Framer Motion |
| Form & Validasi | React Hook Form + Zod |
| Icon | Lucide React |

## 🚀 Setup & Instalasi

### 1. Install dependencies

```bash
npm install
```

### 2. Buat project Supabase

1. Buka [supabase.com](https://supabase.com) → buat project baru.
2. Masuk ke **SQL Editor**, jalankan seluruh isi file `supabase/schema.sql`.
   Ini akan membuat tabel `bookings`, `packages`, `testimonials`, view `booking_availability`, dan Row Level Security policy.
3. Ambil **Project URL** dan **anon public key** dari menu **Project Settings → API**.

### 3. Konfigurasi environment variables

Copy `.env.local.example` menjadi `.env.local`, lalu isi:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_WHATSAPP_NUMBER=6285174143040
```

> Gunakan format nomor WhatsApp internasional tanpa "+" atau "0" di depan (contoh: `62812xxxxxxx`).
> Tidak perlu service role key atau password admin — sistem admin sekarang pakai Supabase Auth (lihat bagian "🔐 Admin Dashboard" di bawah).

### 4. Lengkapi aset media

Website butuh beberapa file media yang belum disertakan (agar ukuran project tetap ringan):

| Lokasi | Keterangan |
|---|---|
| `public/videos/hero-showreel.mp4` | Video background Hero (disarankan < 10MB, sudah di-compress, format landscape) |
| `public/images/hero-poster.jpg` | Fallback image sebelum video Hero termuat |
| `public/images/portfolio/*.jpg` | Foto-foto portfolio (lihat nama file di `lib/data/portfolio.ts`) |
| `public/videos/showreel-*.mp4` + thumbnail di `public/images/portfolio/*-video-*.jpg` | Video showreel (lihat `lib/data/showreel.ts`) |
| `public/images/testimonials/client-*.jpg` | Foto klien testimoni (lihat `lib/data/testimonials.ts`) |

### 5. Jalankan development server

```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

## 📁 Struktur Folder

```
production-house/
├── app/
│   ├── api/
│   │   ├── availability/route.ts   # GET status kalender dari Supabase
│   │   └── booking/route.ts        # POST booking baru
│   ├── globals.css                 # Design tokens & style global
│   ├── layout.tsx                  # Root layout, font, SEO metadata
│   └── page.tsx                    # Homepage — merangkai semua section
├── components/
│   ├── booking/
│   │   ├── BookingCalendar.tsx     # FullCalendar dengan status warna
│   │   └── BookingForm.tsx         # Form booking + redirect WhatsApp
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/                   # Semua section homepage
│   └── ui/                         # Komponen kecil reusable
├── lib/
│   ├── data/                       # Data statis (portfolio, packages, faq, dst)
│   ├── supabase/                   # Client & server Supabase instance
│   ├── validations/                # Zod schema
│   └── site-config.ts              # Konfigurasi brand terpusat
├── supabase/
│   └── schema.sql                  # SQL schema + RLS policy
└── types/
    └── database.ts                 # TypeScript types Supabase
```

## 🔄 Flow Booking

1. User membuka website → melihat portfolio → membuka kalender booking.
2. Kalender fetch status tanggal dari `GET /api/availability` (realtime dari Supabase).
3. User klik tanggal available/pending → form booking muncul dengan tanggal terisi otomatis.
4. Submit form → `POST /api/booking` memvalidasi data, mengecek ulang ketersediaan, lalu insert ke tabel `bookings` dengan status `pending`.
5. User otomatis diarahkan ke WhatsApp dengan pesan yang sudah terformat (nama, jenis acara, lokasi, tanggal, jam).
6. **Admin mengonfirmasi booking** lewat **Booking Management** di `/admin/booking` — tinggal klik tombol Confirm/Cancel, tidak perlu buka Supabase Table Editor manual lagi.
7. Kalender otomatis mencerminkan status terbaru saat di-refresh (tanggal dengan booking `confirmed` akan berubah menjadi Full Booked sesuai threshold di `app/api/availability/route.ts`).

## 🎨 Kustomisasi

- **Warna & font** → `tailwind.config.ts` (token `colors`, `fontFamily`)
- **Info brand, nomor WhatsApp, social media, nav menu** → `lib/site-config.ts`
- **Paket harga, portfolio, testimoni, FAQ** → file-file di `lib/data/`
- **Threshold "Full Booked"** (berapa booking confirmed per hari sebelum dianggap penuh) → `FULL_BOOKED_THRESHOLD` di `app/api/availability/route.ts` dan `app/api/booking/route.ts`

## 🎬 Fitur Status Editing (Editing Queue Tracker)

Halaman publik di `/status-editing` menampilkan antrean editing foto & video secara realtime, supaya client tidak perlu tanya progress via WhatsApp.

**Cara kerja:**
1. Admin/Editor menambah/mengedit project lewat `/admin/editing-queue` (login pakai akun Supabase Auth).
2. Perubahan (progress, status, dsb) langsung tersimpan ke tabel `editing_queue` — diizinkan oleh Row Level Security berdasarkan role user yang login (lihat bagian Admin Dashboard di bawah).
3. Halaman publik `/status-editing` subscribe ke **Supabase Realtime** — begitu admin mengubah data, semua client yang sedang membuka halaman itu langsung melihat update tanpa refresh.
4. Client juga bisa mencari project spesifik pakai nomor invoice, untuk melihat checklist tahapan editing secara detail.

**Setup tambahan:** pastikan Realtime aktif untuk tabel `editing_queue` di Supabase (Database → Replication) — baris `alter publication supabase_realtime add table editing_queue;` di `supabase/schema.sql` biasanya sudah menghandle ini otomatis.

## 🔐 Admin Dashboard (`/admin`)

Sistem admin sekarang pakai **Supabase Auth beneran** (bukan password tunggal) dengan 3 level role:

| Role | Akses |
|---|---|
| **Super Admin** | Semua akses, termasuk kelola akun staff (menyusul di fase berikutnya) |
| **Admin** | Booking Management, Editing Queue (tambah/edit/hapus), Portfolio, Paket |
| **Editor** | Hanya update progress & status di Editing Queue |

**Cara membuat akun admin pertama kali:**

1. Buka Supabase Dashboard → **Authentication → Users → Add user**. Isi email & password, lalu **matikan "Auto Confirm User" jadi ON** (supaya tidak perlu verifikasi email) atau konfirmasi manual.
2. Trigger otomatis di `schema.sql` akan membuat baris di tabel `profiles` dengan role default `editor`.
3. Upgrade akun pertama itu jadi Super Admin lewat **SQL Editor**:
   ```sql
   update profiles set role = 'super_admin' where id = 'paste-user-id-dari-Authentication-Users';
   ```
4. Login di `namadomain.com/login` pakai email & password tadi.

Untuk menambah admin/editor lain, ulangi langkah 1–2, lalu Super Admin bisa set role-nya (fitur kelola akun dari UI menyusul — untuk sekarang lewat SQL Editor: `update profiles set role = 'admin' where id = '...'`).

**Kenapa ini lebih aman dari versi sebelumnya:** tidak ada lagi service role key atau password tunggal yang harus dijaga di environment variable. Akses sepenuhnya diatur oleh Supabase Auth + Row Level Security — kalau butuh cabut akses seseorang, tinggal hapus/nonaktifkan user-nya di Supabase Dashboard.



Disarankan deploy ke **Vercel** (native support Next.js):

1. Push project ke GitHub.
2. Import repo di [vercel.com](https://vercel.com).
3. Tambahkan environment variables yang sama seperti `.env.local` di dashboard Vercel.
4. Deploy.

Supabase tidak perlu deployment tambahan — cukup pastikan project Supabase sudah live.

## 🛠️ Pengembangan Lanjutan (Opsional)

- **Kelola akun staff dari UI** — saat ini tambah admin/editor & ubah role masih lewat Supabase SQL Editor manual; bisa dibuat halaman `/admin/settings` khusus Super Admin.
- **Portfolio CMS** — upload/hapus foto & video langsung dari `/admin/portfolio` (pakai Supabase Storage), menggantikan data statis di `lib/data/portfolio.ts`.
- **Kelola paket harga dari UI** — halaman `/admin/packages` untuk edit `lib/data/packages.ts` tanpa deploy ulang.
- **Notifikasi otomatis** ke admin saat ada booking baru (Supabase Edge Function + WhatsApp API/Fonnte/Twilio).
- **Multi-bahasa** (ID/EN) jika target klien internasional.
