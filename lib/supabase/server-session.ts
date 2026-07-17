import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/types/database";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/**
 * Supabase client untuk Server Component yang butuh tahu siapa user yang login
 * (dipakai di app/admin/**, bukan untuk halaman publik).
 * Membaca session dari cookie request, jadi tau siapa yang login tanpa perlu
 * kirim token manual.
 */
export async function getSessionSupabase() {
  const cookieStore = await cookies();

  return createServerClient<Database>(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // Dipanggil dari Server Component tanpa akses set-cookie (aman diabaikan,
          // karena refresh session sudah ditangani middleware.ts).
        }
      },
    },
  });
}
