import type { EditingQueueItem } from "@/types/database";

/**
 * Ubah tanggal estimasi_selesai jadi label yang ramah dibaca,
 * misal "Estimasi 2 Hari lagi" / "Estimasi hari ini" / "Estimasi terlewat 1 hari".
 */
export function getEstimasiLabel(estimasiSelesai: string | null): string | null {
  if (!estimasiSelesai) return null;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(estimasiSelesai);
  target.setHours(0, 0, 0, 0);

  const diffMs = target.getTime() - today.getTime();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Estimasi selesai hari ini";
  if (diffDays === 1) return "Estimasi selesai besok";
  if (diffDays > 1) return `Estimasi ${diffDays} hari lagi`;
  return `Estimasi terlewat ${Math.abs(diffDays)} hari`;
}

export interface AutoBadge {
  emoji: string;
  label: string;
}

/**
 * Tentukan badge otomatis berdasarkan kondisi project:
 * 🔥 Sedang Diproses — status aktif (bukan menunggu/selesai)
 * ⚡ Prioritas — flag is_priority dari admin
 * ⭐ Express Editing — flag is_express dari admin
 * 🎉 Selesai Hari Ini — completed_at jatuh pada tanggal hari ini
 */
export function getAutoBadges(item: EditingQueueItem): AutoBadge[] {
  const badges: AutoBadge[] = [];

  if (item.is_priority) badges.push({ emoji: "⚡", label: "Prioritas" });
  if (item.is_express) badges.push({ emoji: "⭐", label: "Express Editing" });

  if (item.completed_at) {
    const completedDate = new Date(item.completed_at);
    const today = new Date();
    if (completedDate.toDateString() === today.toDateString()) {
      badges.push({ emoji: "🎉", label: "Selesai Hari Ini" });
    }
  } else if (item.status !== "menunggu") {
    badges.push({ emoji: "🔥", label: "Sedang Diproses" });
  }

  return badges;
}

export function isCompleted(item: EditingQueueItem): boolean {
  return (
    item.status === "siap_dikirim" ||
    item.progress >= 100 ||
    Boolean(item.completed_at)
  );
}

export function formatTanggalIndo(dateStr: string | null): string {
  if (!dateStr) return "-";
  return new Date(dateStr).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Filter list project berdasarkan kategori (photo/video), jenis acara, dan kata kunci
 * pencarian (nama client, invoice, atau nomor WhatsApp).
 */
export function filterEditingQueue(
  items: EditingQueueItem[],
  opts: { kategori?: "photo" | "video"; jenis?: string; query?: string }
): EditingQueueItem[] {
  return items.filter((item) => {
    if (opts.kategori && item.kategori !== opts.kategori) return false;
    if (opts.jenis && opts.jenis !== "All" && item.jenis !== opts.jenis)
      return false;

    if (opts.query) {
      const q = opts.query.toLowerCase().trim();
      const matches =
        item.nama_client.toLowerCase().includes(q) ||
        item.invoice.toLowerCase().includes(q) ||
        (item.whatsapp_number ?? "").toLowerCase().includes(q);
      if (!matches) return false;
    }

    return true;
  });
}
