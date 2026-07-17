"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2, Check, X, Trash2, ShieldAlert } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import type { Booking, BookingStatus } from "@/types/database";
import { can } from "@/lib/auth/roles";
import { useCurrentProfile } from "@/lib/auth/useCurrentProfile";

const statusTabs: { id: BookingStatus | "all"; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "pending", label: "Pending" },
  { id: "confirmed", label: "Confirmed" },
  { id: "cancelled", label: "Cancelled" },
];

const statusStyle: Record<BookingStatus, string> = {
  pending: "bg-status-pending/10 text-status-pending",
  confirmed: "bg-status-available/10 text-status-available",
  cancelled: "bg-status-full/10 text-status-full",
};

export default function AdminBookingPage() {
  const { role, loading: roleLoading } = useCurrentProfile();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<BookingStatus | "all">("all");
  const [deleteTarget, setDeleteTarget] = useState<Booking | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("bookings")
      .select("*")
      .order("event_date", { ascending: true });
    if (!error) setBookings((data as Booking[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  const canManage = can(role, "manageBookings");

  const filtered = useMemo(
    () => bookings.filter((b) => activeTab === "all" || b.status === activeTab),
    [bookings, activeTab]
  );

  const updateStatus = async (booking: Booking, status: BookingStatus) => {
    setActionError(null);
    const { error } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", booking.id);
    if (error) {
      setActionError("Gagal mengubah status — cek izin akses kamu.");
      return;
    }
    fetchBookings();
  };

  const handleDeleteConfirmed = async () => {
    if (!deleteTarget) return;
    setActionError(null);
    const { error } = await supabase.from("bookings").delete().eq("id", deleteTarget.id);
    if (error) {
      setActionError("Gagal menghapus booking — cek izin akses kamu.");
      return;
    }
    setDeleteTarget(null);
    fetchBookings();
  };

  if (roleLoading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="animate-spin text-gold" size={28} />
      </div>
    );
  }

  if (!can(role, "manageBookings") && role === "editor") {
    return (
      <div className="glass-card p-8 text-center max-w-md mx-auto mt-16">
        <ShieldAlert className="mx-auto text-gold mb-4" size={28} />
        <p className="font-display text-lg text-ink mb-2">Akses Terbatas</p>
        <p className="text-sm text-ink-secondary">
          Halaman Booking Management hanya untuk Admin dan Super Admin.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <p className="eyebrow mb-2">Booking</p>
        <h1 className="heading-md text-2xl text-ink">Booking Management</h1>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {statusTabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`rounded-full border px-4 py-2 text-xs transition-colors duration-200 ${
              activeTab === tab.id
                ? "border-gold bg-gold/10 text-gold"
                : "border-base-border text-ink-secondary hover:border-gold/40 hover:text-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {actionError && (
        <p className="mb-4 rounded-lg border border-status-full/30 bg-status-full/10 px-4 py-2.5 text-sm text-status-full">
          {actionError}
        </p>
      )}

      {loading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="animate-spin text-gold" size={28} />
        </div>
      ) : filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-ink-muted">
          Tidak ada booking di kategori ini.
        </p>
      ) : (
        <div className="overflow-x-auto rounded-xl2 border border-base-border">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-base-border bg-base-card text-xs text-ink-muted uppercase tracking-wide">
                <th className="px-4 py-3">Nama</th>
                <th className="px-4 py-3">WhatsApp</th>
                <th className="px-4 py-3">Acara</th>
                <th className="px-4 py-3">Tanggal</th>
                <th className="px-4 py-3">Lokasi</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className="border-b border-base-border/60 last:border-0">
                  <td className="px-4 py-3 text-ink">{b.full_name}</td>
                  <td className="px-4 py-3 text-ink-secondary">{b.whatsapp_number}</td>
                  <td className="px-4 py-3 text-ink-secondary">{b.event_type}</td>
                  <td className="px-4 py-3 text-ink-secondary">
                    {new Date(b.event_date).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="px-4 py-3 text-ink-secondary">{b.event_location}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] ${statusStyle[b.status]}`}>
                      {b.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      {b.status !== "confirmed" && (
                        <button
                          type="button"
                          onClick={() => updateStatus(b, "confirmed")}
                          aria-label="Confirm"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-base-border text-ink-secondary hover:border-status-available/50 hover:text-status-available"
                        >
                          <Check size={13} />
                        </button>
                      )}
                      {b.status !== "cancelled" && (
                        <button
                          type="button"
                          onClick={() => updateStatus(b, "cancelled")}
                          aria-label="Cancel"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-base-border text-ink-secondary hover:border-status-pending/50 hover:text-status-pending"
                        >
                          <X size={13} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(b)}
                        aria-label="Hapus"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-base-border text-ink-secondary hover:border-status-full/50 hover:text-status-full"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setDeleteTarget(null)}
          >
            <div className="glass-card w-full max-w-sm p-6" onClick={(e) => e.stopPropagation()}>
              <p className="font-display text-lg text-ink mb-2">Hapus booking ini?</p>
              <p className="text-sm text-ink-secondary mb-6">
                <span className="text-ink">{deleteTarget.full_name}</span> —{" "}
                {deleteTarget.event_type}. Tindakan ini tidak bisa dibatalkan.
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleDeleteConfirmed}
                  className="flex-1 rounded-full bg-status-full px-5 py-3 text-sm font-semibold text-white"
                >
                  Ya, Hapus
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteTarget(null)}
                  className="btn-secondary flex-1"
                >
                  Batal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
