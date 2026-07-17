import type { EditingStatus } from "@/types/database";

export interface StatusConfig {
  label: string;
  emoji: string;
  colorClass: string; // teks & border
  dotClass: string; // background dot indicator
}

export const statusConfig: Record<EditingStatus, StatusConfig> = {
  menunggu: {
    label: "Menunggu Antrian",
    emoji: "⚪",
    colorClass: "text-ink-secondary border-base-border",
    dotClass: "bg-ink-muted",
  },
  editing: {
    label: "Sedang Editing",
    emoji: "🟡",
    colorClass: "text-status-pending border-status-pending/40",
    dotClass: "bg-status-pending",
  },
  color_grading: {
    label: "Color Grading",
    emoji: "🔵",
    colorClass: "text-sky-400 border-sky-400/40",
    dotClass: "bg-sky-400",
  },
  revisi: {
    label: "Revisi",
    emoji: "🟣",
    colorClass: "text-purple-400 border-purple-400/40",
    dotClass: "bg-purple-400",
  },
  rendering: {
    label: "Rendering",
    emoji: "🟢",
    colorClass: "text-status-available border-status-available/40",
    dotClass: "bg-status-available",
  },
  siap_dikirim: {
    label: "Siap Dikirim",
    emoji: "✅",
    colorClass: "text-status-available border-status-available/40",
    dotClass: "bg-status-available",
  },
};

// Urutan status dipakai untuk dropdown admin & progres visual
export const statusOrder: EditingStatus[] = [
  "menunggu",
  "editing",
  "color_grading",
  "revisi",
  "rendering",
  "siap_dikirim",
];

// Filter jenis acara yang muncul di FilterBar (bisa diperluas sesuai kebutuhan)
export const jenisFilterOptions = [
  "Wedding",
  "Prewedding",
  "Engagement",
  "Graduation",
  "Pengajian",
  "Birthday",
  "Event",
  "Commercial",
] as const;
