"use client";

import { useState, useEffect } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import type { EditingQueueItem, EditingStatus, EditingStep } from "@/types/database";
import { statusOrder, statusConfig, jenisFilterOptions } from "@/lib/editing/status-config";
import { defaultStepsTemplate } from "@/lib/validations/editing-queue";

interface ProjectFormProps {
  initialData?: EditingQueueItem | null;
  onSubmit: (payload: any) => Promise<void>;
  onCancel: () => void;
}

export default function ProjectForm({ initialData, onSubmit, onCancel }: ProjectFormProps) {
  const isEdit = Boolean(initialData);

  const [invoice, setInvoice] = useState(initialData?.invoice ?? "");
  const [namaClient, setNamaClient] = useState(initialData?.nama_client ?? "");
  const [whatsapp, setWhatsapp] = useState(initialData?.whatsapp_number ?? "");
  const [jenis, setJenis] = useState(initialData?.jenis ?? jenisFilterOptions[0]);
  const [kategori, setKategori] = useState<"photo" | "video">(
    initialData?.kategori ?? "photo"
  );
  const [tanggalAcara, setTanggalAcara] = useState(initialData?.tanggal_acara ?? "");
  const [status, setStatus] = useState<EditingStatus>(initialData?.status ?? "menunggu");
  const [progress, setProgress] = useState(initialData?.progress ?? 0);
  const [steps, setSteps] = useState<EditingStep[]>(
    initialData?.steps?.length
      ? initialData.steps
      : defaultStepsTemplate[initialData?.kategori ?? "photo"].map((label) => ({
          label,
          done: false,
        }))
  );
  const [estimasiSelesai, setEstimasiSelesai] = useState(initialData?.estimasi_selesai ?? "");
  const [isPriority, setIsPriority] = useState(initialData?.is_priority ?? false);
  const [isExpress, setIsExpress] = useState(initialData?.is_express ?? false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Reset template steps kalau kategori diganti saat membuat project baru
  useEffect(() => {
    if (!isEdit) {
      setSteps(defaultStepsTemplate[kategori].map((label) => ({ label, done: false })));
    }
  }, [kategori, isEdit]);

  const toggleStepDone = (index: number) => {
    setSteps((prev) =>
      prev.map((s, i) => (i === index ? { ...s, done: !s.done } : s))
    );
  };

  const updateStepLabel = (index: number, label: string) => {
    setSteps((prev) => prev.map((s, i) => (i === index ? { ...s, label } : s)));
  };

  const removeStep = (index: number) => {
    setSteps((prev) => prev.filter((_, i) => i !== index));
  };

  const addStep = () => {
    setSteps((prev) => [...prev, { label: "", done: false }]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const payload: any = {
        invoice,
        nama_client: namaClient,
        whatsapp_number: whatsapp,
        jenis,
        kategori,
        tanggal_acara: tanggalAcara,
        status,
        progress: Number(progress),
        steps: steps.filter((s) => s.label.trim() !== ""),
        estimasi_selesai: estimasiSelesai,
        is_priority: isPriority,
        is_express: isExpress,
      };
      if (isEdit && initialData) payload.id = initialData.id;

      await onSubmit(payload);
    } catch (err: any) {
      setError(err.message ?? "Gagal menyimpan project");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-card max-h-[85vh] overflow-y-auto p-6 md:p-8"
    >
      <div className="flex items-center justify-between mb-6">
        <p className="font-display text-lg text-ink">
          {isEdit ? "Edit Project" : "Tambah Project Baru"}
        </p>
        <button type="button" onClick={onCancel} className="text-ink-muted hover:text-ink">
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="mb-1.5 block text-xs text-ink-secondary">Nomor Invoice</label>
          <input
            required
            disabled={isEdit}
            value={invoice}
            onChange={(e) => setInvoice(e.target.value)}
            placeholder="NG-250701"
            className="input-field disabled:opacity-60"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-ink-secondary">Nama Client</label>
          <input
            required
            value={namaClient}
            onChange={(e) => setNamaClient(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-ink-secondary">Nomor WhatsApp</label>
          <input
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            placeholder="08xxxxxxxxxx"
            className="input-field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-ink-secondary">Jenis Acara</label>
          <select
            value={jenis}
            onChange={(e) => setJenis(e.target.value)}
            className="input-field"
          >
            {jenisFilterOptions.map((j) => (
              <option key={j} value={j}>{j}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-ink-secondary">Kategori</label>
          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value as "photo" | "video")}
            className="input-field"
          >
            <option value="photo">📸 Photo</option>
            <option value="video">🎥 Video</option>
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-ink-secondary">Tanggal Acara</label>
          <input
            type="date"
            value={tanggalAcara ?? ""}
            onChange={(e) => setTanggalAcara(e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-ink-secondary">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as EditingStatus)}
            className="input-field"
          >
            {statusOrder.map((s) => (
              <option key={s} value={s}>
                {statusConfig[s].emoji} {statusConfig[s].label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-ink-secondary">
            Progress ({progress}%)
          </label>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={progress}
            onChange={(e) => setProgress(Number(e.target.value))}
            className="w-full accent-[#D4AF37]"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-xs text-ink-secondary">Estimasi Selesai</label>
          <input
            type="date"
            value={estimasiSelesai ?? ""}
            onChange={(e) => setEstimasiSelesai(e.target.value)}
            className="input-field"
          />
        </div>
        <div className="flex items-center gap-6 pt-6">
          <label className="flex items-center gap-2 text-sm text-ink-secondary">
            <input
              type="checkbox"
              checked={isPriority}
              onChange={(e) => setIsPriority(e.target.checked)}
              className="accent-[#D4AF37]"
            />
            ⚡ Prioritas
          </label>
          <label className="flex items-center gap-2 text-sm text-ink-secondary">
            <input
              type="checkbox"
              checked={isExpress}
              onChange={(e) => setIsExpress(e.target.checked)}
              className="accent-[#D4AF37]"
            />
            ⭐ Express
          </label>
        </div>
      </div>

      {/* Steps checklist */}
      <div className="mt-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs text-ink-secondary">Tahapan Editing</label>
          <button
            type="button"
            onClick={addStep}
            className="inline-flex items-center gap-1 text-xs text-gold hover:text-gold-light"
          >
            <Plus size={13} /> Tambah tahap
          </button>
        </div>
        <div className="space-y-2">
          {steps.map((step, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={step.done}
                onChange={() => toggleStepDone(i)}
                className="accent-[#D4AF37] shrink-0"
              />
              <input
                value={step.label}
                onChange={(e) => updateStepLabel(i, e.target.value)}
                className="input-field flex-1 py-2 text-sm"
                placeholder="Nama tahapan"
              />
              <button
                type="button"
                onClick={() => removeStep(i)}
                className="text-ink-muted hover:text-status-full shrink-0"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-lg border border-status-full/30 bg-status-full/10 px-4 py-2.5 text-sm text-status-full">
          {error}
        </p>
      )}

      <div className="mt-6 flex gap-3">
        <button type="submit" disabled={submitting} className="btn-primary flex-1">
          {submitting ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Tambah Project"}
        </button>
        <button type="button" onClick={onCancel} className="btn-secondary">
          Batal
        </button>
      </div>
    </form>
  );
}
