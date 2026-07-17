"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import type { EditingQueueItem, UserRole } from "@/types/database";
import ProjectForm from "@/components/editing/admin/ProjectForm";
import ProjectTable from "@/components/editing/admin/ProjectTable";
import { can } from "@/lib/auth/roles";
import { useCurrentProfile } from "@/lib/auth/useCurrentProfile";
import { motion, AnimatePresence } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function AdminEditingQueuePage() {
  const { role, loading: roleLoading } = useCurrentProfile();

  const [items, setItems] = useState<EditingQueueItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingItem, setEditingItem] = useState<EditingQueueItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<EditingQueueItem | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from("editing_queue")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error) setItems((data as EditingQueueItem[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const canManage = can(role, "manageEditingQueue"); // insert & delete
  // Editor tetap bisa update (progress/status) walau canManage false — dicek di dalam handleUpdate.

  const handleCreate = async (payload: any) => {
    const { id, ...insertPayload } = payload;
    const { error } = await supabase.from("editing_queue").insert(insertPayload);
    if (error) throw new Error(error.message);
    setShowForm(false);
    fetchItems();
  };

  const handleUpdate = async (payload: any) => {
    const { id, ...updatePayload } = payload;

    // Auto completed_at kalau status jadi siap_dikirim atau progress 100%
    if (updatePayload.status === "siap_dikirim" || updatePayload.progress === 100) {
      updatePayload.completed_at = new Date().toISOString();
    }

    const { error } = await supabase
      .from("editing_queue")
      .update(updatePayload)
      .eq("id", id);
    if (error) throw new Error(error.message);
    setEditingItem(null);
    fetchItems();
  };

  const handleDeleteConfirmed = async () => {
    if (!deleteTarget) return;
    setActionError(null);
    const { error } = await supabase
      .from("editing_queue")
      .delete()
      .eq("id", deleteTarget.id);
    if (error) {
      setActionError("Gagal menghapus — pastikan kamu punya izin (Admin/Super Admin).");
      return;
    }
    setDeleteTarget(null);
    fetchItems();
  };

  if (roleLoading) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="animate-spin text-gold" size={28} />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <p className="eyebrow mb-2">Editing Queue</p>
          <h1 className="heading-md text-2xl text-ink">Kelola Antrean Editing</h1>
        </div>
        {canManage && (
          <button
            type="button"
            onClick={() => {
              setEditingItem(null);
              setShowForm(true);
            }}
            className="btn-primary"
          >
            <Plus size={16} /> Tambah Project
          </button>
        )}
      </div>

      {!canManage && (
        <p className="mb-5 rounded-lg border border-gold/25 bg-gold/5 px-4 py-2.5 text-xs text-ink-secondary">
          Kamu login sebagai <span className="text-gold">Editor</span> — bisa update progress &amp;
          status, tapi tambah/hapus project hanya untuk Admin/Super Admin.
        </p>
      )}

      {loading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="animate-spin text-gold" size={28} />
        </div>
      ) : (
        <ProjectTable
          items={items}
          onEdit={(item) => {
            setEditingItem(item);
            setShowForm(true);
          }}
          onDelete={canManage ? (item) => setDeleteTarget(item) : () => {}}
          hideDelete={!canManage}
        />
      )}

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setShowForm(false)}
          >
            <div className="w-full max-w-2xl" onClick={(e) => e.stopPropagation()}>
              <ProjectForm
                initialData={editingItem}
                onSubmit={editingItem ? handleUpdate : handleCreate}
                onCancel={() => setShowForm(false)}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deleteTarget && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
            onClick={() => setDeleteTarget(null)}
          >
            <div
              className="glass-card w-full max-w-sm p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-display text-lg text-ink mb-2">Hapus project ini?</p>
              <p className="text-sm text-ink-secondary mb-4">
                <span className="text-ink">{deleteTarget.nama_client}</span> —{" "}
                {deleteTarget.invoice}. Tindakan ini tidak bisa dibatalkan.
              </p>
              {actionError && (
                <p className="mb-4 text-sm text-status-full">{actionError}</p>
              )}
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
