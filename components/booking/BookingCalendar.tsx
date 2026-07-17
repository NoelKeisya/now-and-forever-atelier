"use client";

import { useEffect, useMemo, useState, useCallback } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin, { DateClickArg } from "@fullcalendar/interaction";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export type DateStatus = "available" | "pending" | "full";

interface AvailabilityEntry {
  date: string; // YYYY-MM-DD
  status: "pending" | "full";
}

interface BookingCalendarProps {
  selectedDate: string | null;
  onSelectDate: (date: string, status: DateStatus) => void;
}

const legend: { label: string; status: DateStatus; dot: string }[] = [
  { label: "Available", status: "available", dot: "bg-status-available" },
  { label: "Pending", status: "pending", dot: "bg-status-pending" },
  { label: "Full Booked", status: "full", dot: "bg-status-full" },
];

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

export default function BookingCalendar({
  selectedDate,
  onSelectDate,
}: BookingCalendarProps) {
  const [availability, setAvailability] = useState<AvailabilityEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchAvailability = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/availability", { cache: "no-store" });
      if (!res.ok) throw new Error("Gagal memuat kalender");
      const json = await res.json();
      setAvailability(json.availability ?? []);
    } catch (err) {
      setErrorMsg("Kalender gagal dimuat. Coba refresh halaman.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAvailability();
  }, [fetchAvailability]);

  const statusMap = useMemo(() => {
    const map = new Map<string, DateStatus>();
    for (const entry of availability) {
      map.set(entry.date, entry.status);
    }
    return map;
  }, [availability]);

  const getStatus = useCallback(
    (dateStr: string): DateStatus => statusMap.get(dateStr) ?? "available",
    [statusMap]
  );

  const handleDateClick = (arg: DateClickArg) => {
    const dateStr = arg.dateStr;
    if (dateStr < todayISO()) return; // tidak bisa pilih tanggal lampau
    const status = getStatus(dateStr);
    if (status === "full") return; // tidak bisa pilih tanggal full booked
    onSelectDate(dateStr, status);
  };

  return (
    <div className="glass-card p-5 md:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="eyebrow">Booking Calendar</p>
        <div className="flex items-center gap-5">
          {legend.map((item) => (
            <div key={item.status} className="flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
              <span className="text-xs text-ink-secondary">{item.label}</span>
            </div>
          ))}
        </div>
      </div>

      {errorMsg && (
        <p className="mb-4 rounded-lg border border-status-full/30 bg-status-full/10 px-4 py-2.5 text-sm text-status-full">
          {errorMsg}
        </p>
      )}

      <div className="relative">
        {loading && (
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-base-card/70 backdrop-blur-sm">
            <Loader2 className="animate-spin text-gold" size={28} />
          </div>
        )}

        <FullCalendar
          plugins={[dayGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          height="auto"
          headerToolbar={{ left: "prev", center: "title", right: "next" }}
          dateClick={handleDateClick}
          validRange={{ start: todayISO() }}
          dayCellClassNames={(arg) => {
            const dateStr = arg.date.toISOString().split("T")[0];
            const status = getStatus(dateStr);
            const isSelected = dateStr === selectedDate;
            const classes = [`cal-status-${status}`];
            if (isSelected) classes.push("cal-selected");
            return classes;
          }}
          dayCellContent={(arg) => {
            const dateStr = arg.date.toISOString().split("T")[0];
            const status = getStatus(dateStr);
            return (
              <div className="flex flex-col items-center gap-1 py-1">
                <span>{arg.dayNumberText.replace(".", "")}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    status === "available"
                      ? "bg-status-available"
                      : status === "pending"
                      ? "bg-status-pending"
                      : "bg-status-full"
                  }`}
                />
              </div>
            );
          }}
        />
      </div>

      {selectedDate && (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-5 text-sm text-ink-secondary"
        >
          Tanggal dipilih:{" "}
          <span className="text-gold font-medium">
            {new Date(selectedDate).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </span>
        </motion.p>
      )}
    </div>
  );
}
