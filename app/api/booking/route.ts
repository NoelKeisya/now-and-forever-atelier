import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase/server";
import { bookingSchema } from "@/lib/validations/booking";

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = bookingSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Data tidak valid", issues: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const supabase = getServerSupabase();
  const data = parsed.data;

  // Cegah race condition sederhana: cek ulang status tanggal sebelum insert.
  const { data: existing, error: checkError } = await supabase
    .from("booking_availability")
    .select("status")
    .eq("event_date", data.eventDate);

  if (checkError) {
    return NextResponse.json(
      { error: "Gagal memeriksa ketersediaan tanggal." },
      { status: 500 }
    );
  }

  const confirmedCount =
    existing?.filter((row) => row.status === "confirmed").length ?? 0;
  const FULL_BOOKED_THRESHOLD = 1;

  if (confirmedCount >= FULL_BOOKED_THRESHOLD) {
    return NextResponse.json(
      { error: "Mohon maaf, tanggal ini baru saja penuh. Silakan pilih tanggal lain." },
      { status: 409 }
    );
  }

  const { error: insertError, data: inserted } = await supabase
    .from("bookings")
    .insert({
      full_name: data.fullName,
      whatsapp_number: data.whatsappNumber,
      email: data.email || null,
      event_type: data.eventType,
      event_location: data.eventLocation,
      event_date: data.eventDate,
      event_time: data.eventTime,
      notes: data.notes || null,
      status: "pending",
      package_id: null,
    })
    .select()
    .single();

  if (insertError) {
    return NextResponse.json(
      { error: "Gagal menyimpan booking. Silakan coba lagi." },
      { status: 500 }
    );
  }

  return NextResponse.json({ booking: inserted }, { status: 201 });
}
