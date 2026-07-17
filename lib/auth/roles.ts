import type { UserRole } from "@/types/database";

export const roleLabels: Record<UserRole, string> = {
  super_admin: "Super Admin",
  admin: "Admin",
  editor: "Editor",
};

/**
 * Definisi hak akses per role, mengikuti struktur yang sudah didiskusikan:
 * - Super Admin: semua akses, termasuk kelola akun staff
 * - Admin: booking, kalender, portfolio, invoice — tapi tidak kelola akun staff
 * - Editor: hanya update progress editing queue
 */
export const permissions = {
  manageBookings: ["super_admin", "admin"] as UserRole[],
  deleteBookings: ["super_admin", "admin"] as UserRole[],
  manageEditingQueue: ["super_admin", "admin"] as UserRole[], // tambah/hapus project
  updateEditingProgress: ["super_admin", "admin", "editor"] as UserRole[], // update progress/status
  managePortfolio: ["super_admin", "admin"] as UserRole[],
  managePackages: ["super_admin", "admin"] as UserRole[],
  manageStaff: ["super_admin"] as UserRole[],
  viewSettings: ["super_admin"] as UserRole[],
};

export function can(role: UserRole | undefined | null, action: keyof typeof permissions) {
  if (!role) return false;
  return permissions[action].includes(role);
}

export interface NavItem {
  label: string;
  href: string;
  icon: string; // nama icon lucide-react, di-resolve di komponen sidebar
  roles: UserRole[]; // role yang boleh lihat menu ini
}

export const adminNavItems: NavItem[] = [
  { label: "Overview", href: "/admin", icon: "LayoutDashboard", roles: ["super_admin", "admin", "editor"] },
  { label: "Booking", href: "/admin/booking", icon: "CalendarCheck", roles: ["super_admin", "admin"] },
  { label: "Editing Queue", href: "/admin/editing-queue", icon: "ListChecks", roles: ["super_admin", "admin", "editor"] },
  // Menu di bawah ini fondasinya sudah siap (role check), halamannya menyusul di fase berikutnya:
  { label: "Portfolio", href: "/admin/portfolio", icon: "Image", roles: ["super_admin", "admin"] },
  { label: "Paket", href: "/admin/packages", icon: "Tag", roles: ["super_admin", "admin"] },
  { label: "Settings", href: "/admin/settings", icon: "Settings", roles: ["super_admin"] },
];
