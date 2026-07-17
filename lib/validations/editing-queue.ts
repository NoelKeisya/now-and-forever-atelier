import { z } from "zod";

export const editingStepSchema = z.object({
  label: z.string().min(1),
  done: z.boolean(),
});

export const editingStatusEnum = z.enum([
  "menunggu",
  "editing",
  "color_grading",
  "revisi",
  "rendering",
  "siap_dikirim",
]);

export const editingQueueCreateSchema = z.object({
  invoice: z.string().min(3, "Nomor invoice wajib diisi"),
  nama_client: z.string().min(2, "Nama client wajib diisi"),
  whatsapp_number: z.string().optional().or(z.literal("")),
  jenis: z.string().min(2, "Jenis acara wajib diisi"),
  kategori: z.enum(["photo", "video"]),
  tanggal_acara: z.string().optional().or(z.literal("")),
  status: editingStatusEnum.default("menunggu"),
  progress: z.number().min(0).max(100).default(0),
  steps: z.array(editingStepSchema).default([]),
  estimasi_selesai: z.string().optional().or(z.literal("")),
  is_priority: z.boolean().default(false),
  is_express: z.boolean().default(false),
});

export const editingQueueUpdateSchema = editingQueueCreateSchema.partial().extend({
  id: z.string().uuid(),
  completed_at: z.string().nullable().optional(),
});

export type EditingQueueCreateInput = z.infer<typeof editingQueueCreateSchema>;
export type EditingQueueUpdateInput = z.infer<typeof editingQueueUpdateSchema>;

// Template default steps per kategori — dipakai admin saat membuat project baru
// supaya tidak perlu mengetik ulang checklist tiap kali.
export const defaultStepsTemplate: Record<"photo" | "video", string[]> = {
  photo: [
    "Backup Data",
    "Culling",
    "Color Correction",
    "Color Grading",
    "Export",
    "Upload Google Drive",
  ],
  video: [
    "Backup Data",
    "Rough Cut",
    "Color Correction",
    "Color Grading",
    "Sound Mixing",
    "Export",
    "Upload Google Drive",
  ],
};
