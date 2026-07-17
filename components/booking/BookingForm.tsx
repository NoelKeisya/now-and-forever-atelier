"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Loader2, CalendarDays, CheckCircle2 } from "lucide-react";
import {
  bookingSchema,
  eventTypeOptions,
  type BookingFormValues,
} from "@/lib/validations/booking";
import { buildWhatsAppBookingUrl } from "@/lib/site-config";
import type { DateStatus } from "@/components/booking/BookingCalendar";

interface BookingFormProps {
  selectedDate: string | null;
  selectedStatus: DateStatus | null;
  onBookingSuccess?: () => void;
}

function formatDateLabel(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BookingForm({
  selectedDate,
  selectedStatus,
  onBookingSuccess,
}: BookingFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      whatsappNumber: "",
      email: "",
      eventLocation: "",
      eventDate: selectedDate ?? "",
      eventTime: "",
      notes: "",
    },
  });

  // Sinkronkan tanggal terpilih dari kalender ke form
  useEffect(() => {
    if (selectedDate) setValue("eventDate", selectedDate);
  }, [selectedDate, setValue]);

  const onSubmit = async (values: BookingFormValues) => {
    setSubmitError(null);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const json = await res.json();

      if (!res.ok) {
        setSubmitError(
          json.error ?? "Terjadi kesalahan. Silakan coba lagi."
        );
        return;
      }

      setSubmitted(true);
      onBookingSuccess?.();

      const waUrl = buildWhatsAppBookingUrl({
        fullName: values.fullName,
        eventType: values.eventType,
        eventLocation: values.eventLocation,
        eventDate: formatDateLabel(values.eventDate),
        eventTime: values.eventTime,
        notes: values.notes,
      });

      reset();

      // Beri jeda singkat agar user melihat konfirmasi sebelum redirect
      setTimeout(() => {
        window.location.href = waUrl;
      }, 1200);
    } catch (err) {
      setSubmitError("Gagal terhubung ke server. Periksa koneksi internet kamu.");
    }
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-card flex h-full min-h-[300px] flex-col items-center justify-center gap-4 p-8 text-center"
      >
        <CheckCircle2 className="text-status-available" size={40} />
        <p className="font-display text-lg text-ink">Booking Terkirim!</p>
        <p className="text-sm text-ink-secondary max-w-xs">
          Status booking kamu: <span className="text-status-pending">Pending</span>.
          Mengarahkan ke WhatsApp untuk konfirmasi...
        </p>
        <Loader2 className="animate-spin text-gold" size={20} />
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="glass-card flex flex-col gap-5 p-6 md:p-8"
      noValidate
    >
      <div>
        <p className="eyebrow mb-1">Book Your Date</p>
        {selectedDate ? (
          <p className="flex items-center gap-2 text-sm text-ink-secondary">
            <CalendarDays size={15} className="text-gold" />
            {formatDateLabel(selectedDate)}
            {selectedStatus === "pending" && (
              <span className="text-status-pending">(masih pending — cadangan tersedia)</span>
            )}
          </p>
        ) : (
          <p className="text-sm text-ink-secondary">
            Pilih tanggal pada kalender di samping terlebih dahulu.
          </p>
        )}
      </div>

      <input type="hidden" {...register("eventDate")} />
      {errors.eventDate && (
        <p className="-mt-3 text-xs text-status-full">{errors.eventDate.message}</p>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-2 block text-xs text-ink-secondary">
            Nama Lengkap
          </label>
          <input
            id="fullName"
            type="text"
            placeholder="Nama kamu"
            className="input-field"
            {...register("fullName")}
          />
          {errors.fullName && (
            <p className="mt-1.5 text-xs text-status-full">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="whatsappNumber" className="mb-2 block text-xs text-ink-secondary">
            Nomor WhatsApp
          </label>
          <input
            id="whatsappNumber"
            type="tel"
            placeholder="08xxxxxxxxxx"
            className="input-field"
            {...register("whatsappNumber")}
          />
          {errors.whatsappNumber && (
            <p className="mt-1.5 text-xs text-status-full">
              {errors.whatsappNumber.message}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block text-xs text-ink-secondary">
          Email <span className="text-ink-muted">(opsional)</span>
        </label>
        <input
          id="email"
          type="email"
          placeholder="nama@email.com"
          className="input-field"
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1.5 text-xs text-status-full">{errors.email.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="eventType" className="mb-2 block text-xs text-ink-secondary">
            Jenis Acara
          </label>
          <select
            id="eventType"
            className="input-field appearance-none"
            defaultValue=""
            {...register("eventType")}
          >
            <option value="" disabled>
              Pilih jenis acara
            </option>
            {eventTypeOptions.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p className="mt-1.5 text-xs text-status-full">{errors.eventType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="eventTime" className="mb-2 block text-xs text-ink-secondary">
            Jam Acara
          </label>
          <input
            id="eventTime"
            type="time"
            className="input-field"
            {...register("eventTime")}
          />
          {errors.eventTime && (
            <p className="mt-1.5 text-xs text-status-full">{errors.eventTime.message}</p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="eventLocation" className="mb-2 block text-xs text-ink-secondary">
          Lokasi Acara
        </label>
        <input
          id="eventLocation"
          type="text"
          placeholder="Nama tempat, kota"
          className="input-field"
          {...register("eventLocation")}
        />
        {errors.eventLocation && (
          <p className="mt-1.5 text-xs text-status-full">
            {errors.eventLocation.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="notes" className="mb-2 block text-xs text-ink-secondary">
          Catatan Tambahan <span className="text-ink-muted">(opsional)</span>
        </label>
        <textarea
          id="notes"
          rows={3}
          placeholder="Detail tambahan tentang acara kamu..."
          className="input-field resize-none"
          {...register("notes")}
        />
        {errors.notes && (
          <p className="mt-1.5 text-xs text-status-full">{errors.notes.message}</p>
        )}
      </div>

      {submitError && (
        <p className="rounded-lg border border-status-full/30 bg-status-full/10 px-4 py-2.5 text-sm text-status-full">
          {submitError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || !selectedDate}
        className="btn-primary mt-1 w-full disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSubmitting ? (
          <>
            <Loader2 size={16} className="animate-spin" /> Memproses...
          </>
        ) : (
          "Book Now"
        )}
      </button>

      <p className="text-center text-[11px] text-ink-muted">
        Setelah submit, kamu akan diarahkan ke WhatsApp untuk konfirmasi dengan admin.
      </p>
    </form>
  );
}
