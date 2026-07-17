"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  CalendarCheck,
  ListChecks,
  Image as ImageIcon,
  Tag,
  Settings,
} from "lucide-react";
import type { UserRole } from "@/types/database";
import { adminNavItems } from "@/lib/auth/roles";
import { siteConfig } from "@/lib/site-config";

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard,
  CalendarCheck,
  ListChecks,
  Image: ImageIcon,
  Tag,
  Settings,
};

interface SidebarProps {
  role: UserRole;
}

export default function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const visibleItems = adminNavItems.filter((item) => item.roles.includes(role));

  return (
    <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-base-border bg-base-card/40 min-h-screen">
      <div className="flex items-center gap-3 px-6 py-6 border-b border-base-border">
        <Image
          src={siteConfig.logo}
          alt="logo"
          width={32}
          height={32}
          className="h-8 w-8 object-contain"
        />
        <div>
          <p className="font-display text-sm text-ink">{siteConfig.name}</p>
          <p className="text-[10px] text-ink-muted tracking-wide uppercase">Dashboard</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-1">
        {visibleItems.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors duration-200 ${
                isActive
                  ? "bg-gold/10 text-gold"
                  : "text-ink-secondary hover:bg-base-elevated hover:text-ink"
              }`}
            >
              <Icon size={16} />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
