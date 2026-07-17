import type { EditingStatus } from "@/types/database";
import { statusConfig } from "@/lib/editing/status-config";

interface StatusBadgeProps {
  status: EditingStatus;
  size?: "sm" | "md";
}

export default function StatusBadge({ status, size = "md" }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-medium ${
        config.colorClass
      } ${size === "sm" ? "text-[11px]" : "text-xs"}`}
    >
      <span>{config.emoji}</span>
      {config.label}
    </span>
  );
}
