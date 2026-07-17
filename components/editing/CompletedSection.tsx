"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Camera, Video as VideoIcon } from "lucide-react";
import type { EditingQueueItem } from "@/types/database";
import { formatTanggalIndo } from "@/lib/editing/helpers";

interface CompletedSectionProps {
  items: EditingQueueItem[];
}

export default function CompletedSection({ items }: CompletedSectionProps) {
  if (items.length === 0) return null;

  return (
    <div className="mt-16">
      <div className="flex items-center gap-3 mb-6">
        <CheckCircle2 className="text-status-available" size={20} />
        <h3 className="font-display text-xl text-ink">Completed Project</h3>
        <span className="text-xs text-ink-muted">({items.length})</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-xl2 border border-status-available/25 bg-base-card p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-status-available/10 text-status-available">
                    {item.kategori === "photo" ? (
                      <Camera size={13} />
                    ) : (
                      <VideoIcon size={13} />
                    )}
                  </span>
                  <div>
                    <p className="font-display text-sm text-ink">
                      {item.nama_client}
                    </p>
                    <p className="text-[11px] text-ink-muted">{item.invoice}</p>
                  </div>
                </div>
                <CheckCircle2 size={16} className="text-status-available shrink-0" />
              </div>

              <p className="mt-3 text-xs text-ink-secondary">{item.jenis}</p>
              <p className="mt-1 text-[11px] text-ink-muted">
                Selesai:{" "}
                {item.completed_at
                  ? formatTanggalIndo(item.completed_at.split("T")[0])
                  : "-"}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
