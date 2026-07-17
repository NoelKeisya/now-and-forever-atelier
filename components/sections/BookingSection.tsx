"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import BookingCalendar, {
  type DateStatus,
} from "@/components/booking/BookingCalendar";
import BookingForm from "@/components/booking/BookingForm";

export default function BookingSection() {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<DateStatus | null>(
    null
  );
  const [calendarKey, setCalendarKey] = useState(0);

  const handleSelectDate = (date: string, status: DateStatus) => {
    setSelectedDate(date);
    setSelectedStatus(status);
  };

  // Setelah booking sukses, paksa kalender fetch ulang data terbaru
  const handleBookingSuccess = () => {
    setCalendarKey((k) => k + 1);
  };

  return (
    <section id="booking" className="section-padding bg-base-card/40">
      <div className="container-page">
        <SectionHeading
          eyebrow="Booking"
          title="Pilih tanggal, amankan momen kamu"
          description="Cek ketersediaan jadwal secara realtime. Tanggal hijau tersedia, kuning masih pending, merah sudah penuh."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5 lg:items-start">
          <div className="lg:col-span-3">
            <BookingCalendar
              key={calendarKey}
              selectedDate={selectedDate}
              onSelectDate={handleSelectDate}
            />
          </div>

          <div className="lg:col-span-2">
            <BookingForm
              selectedDate={selectedDate}
              selectedStatus={selectedStatus}
              onBookingSuccess={handleBookingSuccess}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
