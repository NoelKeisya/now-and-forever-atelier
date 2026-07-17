"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut, Menu, X } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import type { UserRole } from "@/types/database";
import { roleLabels } from "@/lib/auth/roles";
import MobileSidebar from "./MobileSidebar";

interface TopbarProps {
  email: string;
  role: UserRole;
}

export default function Topbar({ email, role }: TopbarProps) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <>
      <header className="flex items-center justify-between border-b border-base-border bg-base px-5 lg:px-8 py-4">
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="lg:hidden text-ink-secondary"
          aria-label="Buka menu"
        >
          <Menu size={20} />
        </button>

        <div className="hidden lg:block" />

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-sm text-ink">{email}</p>
            <span className="inline-block rounded-full bg-gold/10 px-2 py-0.5 text-[10px] text-gold uppercase tracking-wide">
              {roleLabels[role]}
            </span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Keluar"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-base-border text-ink-secondary hover:border-status-full/40 hover:text-status-full transition-colors"
          >
            <LogOut size={15} />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <MobileSidebar role={role} onClose={() => setMobileOpen(false)} />
      )}
    </>
  );
}
