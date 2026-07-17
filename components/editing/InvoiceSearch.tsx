"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, CheckCircle2, Circle, Clock, X } from "lucide-react";
import type { EditingQueueItem } from "@/types/database";
import StatusBadge from "./StatusBadge";
import ProgressBar from "./ProgressBar";
import { formatTanggalIndo, getEstimasiLabel } from "@/lib/editing/helpers";

interface InvoiceSearchProps {
  items: EditingQueueItem[];
}

export default function InvoiceSearch({ items }: InvoiceSearchProps) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<EditingQueueItem | null | "not-found">(
    null
  );

  const handleSearch = () => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return;

    const found = items.find(
      (item) => item.invoice.toLowerCase() === trimmed
    );
    setResult(found ?? "not-found");
  };

  const handleReset = () => {
    setQuery("");
    setResult(null);
  };

  return (
    <div className="glass-card p-6 md:p-8">
      <p className="eyebrow mb-1">Cek Status Project Kamu</p>
      <p className="text-sm text-ink-secondary mb-5">
        Masukkan nomor invoice / kode booking untuk melihat progress editing.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Contoh: NG-250701"
            className="input-field pl-11"
          />
        </div>
        <button type="button" onClick={handleSearch} className="btn-primary shrink-0">
          Cari
        </button>
      </div>

      <AnimatePresence mode="wait">
        {result === "not-found" && (
          <motion.p
            key="not-found"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-5 rounded-lg border border-status-full/30 bg-status-full/10 px-4 py-3 text-sm text-status-full"
          >
            Invoice tidak ditemukan. Periksa kembali nomor invoice kamu, atau
            hubungi admin via WhatsApp.
          </motion.p>
        )}

        {result && result !== "not-found" && (
          <motion.div
            key={result.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-6 rounded-xl2 border border-gold/30 bg-base-elevated p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-ink-muted">Invoice</p>
                <p className="font-display text-lg text-ink">{result.invoice}</p>
              </div>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Tutup hasil"
                className="text-ink-muted hover:text-ink transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-xs text-ink-muted">Nama</p>
                <p className="text-ink mt-0.5">{result.nama_client}</p>
              </div>
              <div>
                <p className="text-xs text-ink-muted">Jenis</p>
                <p className="text-ink mt-0.5">{result.jenis}</p>
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs text-ink-muted mb-2">Status</p>
              <StatusBadge status={result.status} />
            </div>

            <div className="mt-4">
              <p className="text-xs text-ink-muted mb-2">Progress</p>
              <ProgressBar progress={result.progress} />
            </div>

            {result.steps?.length > 0 && (
              <div className="mt-5">
                <p className="text-xs text-ink-muted mb-3">Tahapan</p>
                <ul className="space-y-2">
                  {result.steps.map((step, i) => {
                    const isCurrent =
                      !step.done &&
                      result.steps.slice(0, i).every((s) => s.done);
                    return (
                      <li
                        key={step.label}
                        className="flex items-center gap-2.5 text-sm"
                      >
                        {step.done ? (
                          <CheckCircle2 size={16} className="text-status-available shrink-0" />
                        ) : isCurrent ? (
                          <Clock size={16} className="text-status-pending shrink-0" />
                        ) : (
                          <Circle size={16} className="text-ink-muted shrink-0" />
                        )}
                        <span
                          className={
                            step.done
                              ? "text-ink-secondary"
                              : isCurrent
                              ? "text-ink font-medium"
                              : "text-ink-muted"
                          }
                        >
                          {step.label}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {result.estimasi_selesai && (
              <p className="mt-5 text-sm text-ink-secondary">
                Estimasi Selesai:{" "}
                <span className="text-gold font-medium">
                  {formatTanggalIndo(result.estimasi_selesai)}
                </span>{" "}
                <span className="text-ink-muted">
                  ({getEstimasiLabel(result.estimasi_selesai)})
                </span>
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
