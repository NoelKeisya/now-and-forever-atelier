import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Client-side Supabase instance — dipakai di komponen "use client".
// Pakai createBrowserClient (bukan createClient biasa) supaya session Auth
// tersimpan di cookie dan bisa dibaca juga oleh middleware & Server Components.
export const supabase = createBrowserClient<Database>(supabaseUrl, supabaseAnonKey);
