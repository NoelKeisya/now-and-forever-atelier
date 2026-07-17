import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSessionSupabase } from "@/lib/supabase/server-session";
import Sidebar from "@/components/admin/Sidebar";
import Topbar from "@/components/admin/Topbar";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await getSessionSupabase();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Lapisan pertahanan kedua di samping middleware.ts — kalau entah bagaimana
  // lolos middleware tanpa session, tetap dilempar ke /login di sini.
  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  // Profile seharusnya selalu ada (dibuat otomatis via trigger saat signup),
  // tapi jaga-jaga kalau belum sempat ter-generate.
  const role = profile?.role ?? "editor";

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role={role} />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar email={user.email ?? "-"} role={role} />
        <main className="flex-1 p-5 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
