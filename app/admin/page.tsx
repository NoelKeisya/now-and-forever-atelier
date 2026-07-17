import { CalendarClock, CalendarCheck2, Camera, Video as VideoIcon } from "lucide-react";
import { getSessionSupabase } from "@/lib/supabase/server-session";
import { formatTanggalIndo } from "@/lib/editing/helpers";

async function getStats() {
  const supabase = await getSessionSupabase();

  const [
    { count: pendingBookings },
    { count: confirmedBookings },
    { count: photoActive },
    { count: videoActive },
    { data: recentBookings },
  ] = await Promise.all([
    supabase.from("bookings").select("*", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("bookings").select("*", { count: "exact", head: true }).eq("status", "confirmed"),
    supabase
      .from("editing_queue")
      .select("*", { count: "exact", head: true })
      .eq("kategori", "photo")
      .neq("status", "siap_dikirim"),
    supabase
      .from("editing_queue")
      .select("*", { count: "exact", head: true })
      .eq("kategori", "video")
      .neq("status", "siap_dikirim"),
    supabase
      .from("bookings")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(5),
  ]);

  return {
    pendingBookings: pendingBookings ?? 0,
    confirmedBookings: confirmedBookings ?? 0,
    photoActive: photoActive ?? 0,
    videoActive: videoActive ?? 0,
    recentBookings: recentBookings ?? [],
  };
}

export default async function AdminOverviewPage() {
  const stats = await getStats();

  const cards = [
    {
      label: "Booking Pending",
      value: stats.pendingBookings,
      icon: CalendarClock,
      color: "text-status-pending",
    },
    {
      label: "Booking Confirmed",
      value: stats.confirmedBookings,
      icon: CalendarCheck2,
      color: "text-status-available",
    },
    {
      label: "Photo Editing Aktif",
      value: stats.photoActive,
      icon: Camera,
      color: "text-gold",
    },
    {
      label: "Video Editing Aktif",
      value: stats.videoActive,
      icon: VideoIcon,
      color: "text-gold",
    },
  ];

  return (
    <div>
      <p className="eyebrow mb-2">Overview</p>
      <h1 className="heading-md text-2xl text-ink mb-8">Ringkasan Hari Ini</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => (
          <div key={card.label} className="glass-card p-5">
            <span className={`inline-flex h-10 w-10 items-center justify-center rounded-full bg-base-elevated ${card.color}`}>
              <card.icon size={17} />
            </span>
            <p className="mt-4 font-display text-3xl text-ink">{card.value}</p>
            <p className="mt-1 text-xs text-ink-secondary">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 glass-card p-6">
        <p className="font-display text-base text-ink mb-4">Booking Terbaru</p>
        {stats.recentBookings.length === 0 ? (
          <p className="text-sm text-ink-muted py-6 text-center">Belum ada booking masuk.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-xs text-ink-muted uppercase tracking-wide border-b border-base-border">
                  <th className="py-2.5 pr-4">Nama</th>
                  <th className="py-2.5 pr-4">Acara</th>
                  <th className="py-2.5 pr-4">Tanggal</th>
                  <th className="py-2.5 pr-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentBookings.map((b: any) => (
                  <tr key={b.id} className="border-b border-base-border/60 last:border-0">
                    <td className="py-2.5 pr-4 text-ink">{b.full_name}</td>
                    <td className="py-2.5 pr-4 text-ink-secondary">{b.event_type}</td>
                    <td className="py-2.5 pr-4 text-ink-secondary">
                      {formatTanggalIndo(b.event_date)}
                    </td>
                    <td className="py-2.5 pr-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] ${
                          b.status === "confirmed"
                            ? "bg-status-available/10 text-status-available"
                            : b.status === "pending"
                            ? "bg-status-pending/10 text-status-pending"
                            : "bg-base-elevated text-ink-secondary"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
