import { z } from "zod";

export const eventTypeOptions = [
  "Wedding",
  "Prewedding / Engagement",
  "Corporate Event",
  "Birthday / Private Party",
  "Product / Commercial",
  "Documentary",
  "Lainnya",
] as const;

export const bookingSchema = z.object({
  fullName: z
    .string()
    .min(3, "Nama lengkap minimal 3 karakter")
    .max(100, "Nama terlalu panjang"),
  whatsappNumber: z
    .string()
    .min(9, "Nomor WhatsApp tidak valid")
    .max(15, "Nomor WhatsApp tidak valid")
    .regex(/^[0-9+]+$/, "Hanya boleh angka (dan tanda + di depan)"),
  email: z
    .string()
    .email("Format email tidak valid")
    .optional()
    .or(z.literal("")),
  eventType: z.enum(eventTypeOptions, {
    errorMap: () => ({ message: "Pilih jenis acara" }),
  }),
  eventLocation: z
    .string()
    .min(3, "Lokasi acara wajib diisi")
    .max(150, "Lokasi terlalu panjang"),
  eventDate: z.string().min(1, "Pilih tanggal terlebih dahulu"),
  eventTime: z.string().min(1, "Jam acara wajib diisi"),
  notes: z.string().max(500, "Catatan maksimal 500 karakter").optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;
