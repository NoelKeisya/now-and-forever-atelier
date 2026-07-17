// Tipe data yang merepresentasikan schema tabel Supabase.
// Sesuaikan dengan SQL schema di /supabase/schema.sql

// Status baris booking (lihat CHECK constraint di supabase/schema.sql).
// Beda dengan status ketersediaan tanggal di kalender (available/pending/full) —
// itu dihitung on-the-fly di app/api/availability/route.ts, bukan disimpan langsung.
export type BookingStatus = "pending" | "confirmed" | "cancelled";

export interface Booking {
  id: string;
  full_name: string;
  whatsapp_number: string;
  email: string | null;
  event_type: string;
  event_location: string;
  event_date: string; // format: YYYY-MM-DD
  event_time: string; // format: HH:mm
  notes: string | null;
  status: BookingStatus;
  package_id: string | null;
  created_at: string;
}

export interface Package {
  id: string;
  name: string;
  price: number;
  description: string;
  features: string[];
  is_popular: boolean;
}

export interface Testimonial {
  id: string;
  client_name: string;
  event_type: string;
  message: string;
  rating: number;
  photo_url: string | null;
}

export type UserRole = "super_admin" | "admin" | "editor";

export interface Profile {
  id: string;
  full_name: string | null;
  role: UserRole;
  created_at: string;
}

export type EditingCategory = "photo" | "video";

export type EditingStatus =
  | "menunggu"
  | "editing"
  | "color_grading"
  | "revisi"
  | "rendering"
  | "siap_dikirim";

export interface EditingStep {
  label: string;
  done: boolean;
}

export interface EditingQueueItem {
  id: string;
  invoice: string;
  nama_client: string;
  whatsapp_number: string | null;
  jenis: string;
  kategori: EditingCategory;
  tanggal_acara: string | null; // YYYY-MM-DD
  status: EditingStatus;
  progress: number; // 0-100
  steps: EditingStep[];
  estimasi_selesai: string | null; // YYYY-MM-DD
  completed_at: string | null;
  is_priority: boolean;
  is_express: boolean;
  created_at: string;
}

// Minimal Database type agar kompatibel dengan generic createClient<Database>
export interface Database {
  public: {
    Tables: {
      bookings: {Relationships: []
        Row: Booking;
        Insert: Omit<Booking, "id" | "created_at" | "status"> & {
          status?: BookingStatus;
        };
        Update: Partial<Booking>;
        Relationships: [];
      };
      packages: {Relationships: []
        Row: Package;
        Insert: Omit<Package, "id">;
        Update: Partial<Package>;
        Relationships: [];
      };
      testimonials: {Relationships: []
        Row: Testimonial;
        Insert: Omit<Testimonial, "id">;
        Update: Partial<Testimonial>;
        Relationships: [];
      };
      editing_queue: {Relationships: []
        Row: EditingQueueItem;
        Insert: Omit<EditingQueueItem, "id" | "created_at"> & {
          id?: string;
          created_at?: string;
        };
        Update: Partial<EditingQueueItem>;
        Relationships: [];
      };
      profiles: {Relationships: []
        Row: Profile;
        Insert: Omit<Profile, "created_at"> & { created_at?: string };
        Update: Partial<Profile>;
        Relationships: [];
      };
    };
    Views: {
      booking_availability: {
        Row: {
          event_date: string;
          status: BookingStatus;
        };
      };
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
