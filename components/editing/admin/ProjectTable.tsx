"use client";

import { Camera, Video as VideoIcon, Pencil, Trash2 } from "lucide-react";
import type { EditingQueueItem } from "@/types/database";
import StatusBadge from "../StatusBadge";
import { formatTanggalIndo } from "@/lib/editing/helpers";

interface ProjectTableProps {
  items: EditingQueueItem[];
  onEdit: (item: EditingQueueItem) => void;
  onDelete: (item: EditingQueueItem) => void;
  hideDelete?: boolean;
}

export default function ProjectTable({ items, onEdit, onDelete, hideDelete = false }: ProjectTableProps) {
  if (items.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-ink-muted">
        Belum ada project. Klik &ldquo;Tambah Project&rdquo; untuk memulai.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl2 border border-base-border">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-base-border bg-base-card text-xs text-ink-muted uppercase tracking-wide">
            <th className="px-4 py-3">Kategori</th>
            <th className="px-4 py-3">Invoice</th>
            <th className="px-4 py-3">Client</th>
            <th className="px-4 py-3">Jenis</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Progress</th>
            <th className="px-4 py-3">Estimasi</th>
            <th className="px-4 py-3 text-right">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className="border-b border-base-border/60 last:border-0">
              <td className="px-4 py-3">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold/10 text-gold">
                  {item.kategori === "photo" ? <Camera size={13} /> : <VideoIcon size={13} />}
                </span>
              </td>
              <td className="px-4 py-3 text-ink-secondary">{item.invoice}</td>
              <td className="px-4 py-3 text-ink">{item.nama_client}</td>
              <td className="px-4 py-3 text-ink-secondary">{item.jenis}</td>
              <td className="px-4 py-3">
                <StatusBadge status={item.status} size="sm" />
              </td>
              <td className="px-4 py-3 text-ink-secondary">{item.progress}%</td>
              <td className="px-4 py-3 text-ink-secondary">
                {item.estimasi_selesai ? formatTanggalIndo(item.estimasi_selesai) : "-"}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    aria-label="Edit"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-base-border text-ink-secondary hover:border-gold/50 hover:text-gold"
                  >
                    <Pencil size={13} />
                  </button>
                  {!hideDelete && (
                    <button
                      type="button"
                      onClick={() => onDelete(item)}
                      aria-label="Hapus"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-base-border text-ink-secondary hover:border-status-full/50 hover:text-status-full"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
