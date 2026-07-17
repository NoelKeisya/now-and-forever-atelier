"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  CalendarCheck,
  ListChecks,
  Image as ImageIcon,
  Tag,
  Settings,
  X,
} from "lucide-react";
import type { UserRole } from "@/types/database";
import { adminNavItems } from "@/lib/auth/roles";

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  CalendarCheck,
  ListChecks,
  Image: ImageIcon,
  Tag,
  Settings,
};

interface MobileSidebarProps {
  role: UserRole;
  onClose: () => void;
}

export default function MobileSidebar({ role, onClose }: MobileSidebarProps) {
  const pathname = usePathname();
  const visibleItems = adminNavItems.filter((item) => item.roles.includes(role));

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/60 lg:hidden"
        onClick={onClose}
      >
        <motion.div
          initial={{ x: -280 }}
          animate={{ x: 0 }}
          exit={{ x: -280 }}
          transition={{ duration: 0.25 }}
          className="h-full w-64 bg-base-card border-r border-base-border p-5"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-6">
            <p className="font-display text-sm text-ink">Menu</p>
            <button onClick={onClose} aria-label="Tutup menu" className="text-ink-muted">
              <X size={18} />
            </button>
          </div>

          <nav className="space-y-1">
            {visibleItems.map((item) => {
              const Icon = iconMap[item.icon];
              const isActive =
                item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm ${
                    isActive ? "bg-gold/10 text-gold" : "text-ink-secondary"
                  }`}
                >
                  <Icon size={16} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
