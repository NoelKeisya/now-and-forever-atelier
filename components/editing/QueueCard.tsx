"use client";

import { motion } from "framer-motion";
import { Camera, Video as VideoIcon, MapPin, Calendar } from "lucide-react";
import type { EditingQueueItem } from "@/types/database";
import StatusBadge from "./StatusBadge";
import ProgressBar from "./ProgressBar";
import { getAutoBadges, getEstimasiLabel, formatTanggalIndo } from "@/lib/editing/helpers";

interface QueueCardProps {
  item: EditingQueueItem;
  queueNumber: number;
}

export default function QueueCard({ item, queueNumber }: QueueCardProps) {
  const badges = getAutoBadges(item);
  const estimasiLabel = getEstimasiLabel(item.estimasi_selesai);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 md:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 font-display text-sm text-gold">
            {String(queueNumber).padStart(2, "0")}
          </span>
          <div>
            <p className="font-display text-base text-ink">{item.nama_client}</p>
            <p className="text-xs text-ink-muted mt-0.5">{item.invoice}</p>
          </div>
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-base-border text-gold">
          {item.kategori === "photo" ? <Camera size={14} /> : <VideoIcon size={14} />}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-ink-secondary">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={12} className="text-gold" /> {item.jenis}
        </span>
        {item.tanggal_acara && (
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={12} className="text-gold" />
            {formatTanggalIndo(item.tanggal_acara)}
          </span>
        )}
      </div>

      {badges.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {badges.map((badge) => (
            <span
              key={badge.label}
              className="inline-flex items-center gap-1 rounded-full bg-base-elevated px-2.5 py-1 text-[10px] text-ink-secondary"
            >
              {badge.emoji} {badge.label}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4">
        <StatusBadge status={item.status} size="sm" />
      </div>

      <div className="mt-4">
        <ProgressBar progress={item.progress} />
      </div>

      {estimasiLabel && (
        <p className="mt-2 text-xs text-ink-muted">{estimasiLabel}</p>
      )}
    </motion.div>
  );
}
