import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase/server";

// Ambang jumlah booking "pending/confirmed" dalam satu tanggal sebelum dianggap Full.
// Sesuaikan dengan kapasitas tim (misal 1 tim = 1 event/hari => threshold 1).
const FULL_BOOKED_THRESHOLD = 1;

export async function GET() {
  const supabase = getServerSupabase();

  const { data, error } = await supabase
    .from("booking_availability")
    .select("event_date, status");

  if (error) {
    return NextResponse.json(
      { error: "Gagal mengambil data ketersediaan." },
      { status: 500 }
    );
  }

  // Kelompokkan per tanggal untuk menentukan status akhir kalender:
  // - confirmed sebanyak >= threshold  -> full
  // - ada pending                       -> pending
  // - tidak ada data                    -> available (tidak dikirim, default di client)
  const grouped: Record<string, { confirmed: number; pending: number }> = {};

  for (const row of data ?? []) {
    const key = row.event_date;
    if (!grouped[key]) grouped[key] = { confirmed: 0, pending: 0 };
    if (row.status === "confirmed") grouped[key].confirmed += 1;
    if (row.status === "pending") grouped[key].pending += 1;
  }

  const availability = Object.entries(grouped).map(([date, counts]) => {
    let status: "pending" | "full" = "pending";
    if (counts.confirmed >= FULL_BOOKED_THRESHOLD) status = "full";
    return { date, status };
  });

  return NextResponse.json({ availability });
}
