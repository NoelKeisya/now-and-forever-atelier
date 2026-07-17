// Konfigurasi brand terpusat.
// Ubah di sini saja jika nama, kontak, atau nav berubah — tidak perlu edit tiap komponen.

export const siteConfig = {
  name: "NG Production",
  tagline: "We capture moments, you cherish forever.",
  description:
    "Photo & Video Production House — cinematic visual storytelling untuk wedding, commercial, event, dan documentary.",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "6285174143040",
  email: "hello@ngproduction.id",
  address: "Jakarta, Indonesia",
  social: {
    instagram: "https://instagram.com/nfatelier.photovideo",
    youtube: "https://youtube.com/@ngproduction",
    whatsapp: "https://wa.me/6285174143040",
    tiktok: "https://tiktok.com/@ngproduction",
  },
  logo: "/images/logo.png",
};

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Services", href: "/#services" },
  { label: "Packages", href: "/#packages" },
  { label: "Booking", href: "/#booking" },
  { label: "Status Editing", href: "/status-editing" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

/**
 * Membentuk pesan WhatsApp otomatis dari data booking,
 * lalu mengembalikan URL wa.me siap redirect.
 */
export function buildWhatsAppBookingUrl(data: {
  fullName: string;
  eventType: string;
  eventLocation: string;
  eventDate: string;
  eventTime: string;
  notes?: string;
}) {
  const message = `Halo ${siteConfig.name}, saya ingin konfirmasi booking:

Nama: ${data.fullName}
Jenis Acara: ${data.eventType}
Lokasi: ${data.eventLocation}
Tanggal: ${data.eventDate}
Jam: ${data.eventTime}${data.notes ? `\nCatatan: ${data.notes}` : ""}

Mohon info ketersediaan dan langkah selanjutnya. Terima kasih.`;

  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}
