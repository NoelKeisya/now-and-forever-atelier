// Data lengkap paket harga NF Atelier — ditranskrip dari pricelist resmi.
// Struktur: EventCategory -> ServiceType (Photography/Videography/Combo) -> PriceTier (Basic/Standar/Premium)
// Banyak kategori (Prewedding, Engagement, Pengajian, Birthday) berbagi tier yang identik
// dengan pricelist aslinya, jadi didefinisikan sekali lalu di-reuse agar data tetap DRY.

export type TierName = "Basic" | "Standar" | "Premium";

export interface PriceTier {
  tier: TierName;
  price: number;
  features: string[];
}

export interface ServiceType {
  id: string;
  label: string;
  tiers: PriceTier[];
  addOns?: { label: string; price: number }[];
}

export interface EventCategory {
  id: string;
  label: string;
  services: ServiceType[];
}

// ===== TIER YANG DIPAKAI BERSAMA (Prewedding, Engagement, Pengajian, Birthday) =====

const sharedPhotographyTiers: PriceTier[] = [
  {
    tier: "Basic",
    price: 250000,
    features: [
      "1 Photographer",
      "60 Menit sesi foto",
      "Unlimited foto selama jam sesi",
      "Unlimited file (Mentah)",
      "30 file edit",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Standar",
    price: 450000,
    features: [
      "1 Photographer",
      "90 - 120 Menit sesi foto",
      "Unlimited foto selama jam sesi",
      "Unlimited file (Mentah)",
      "50 file edit",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Premium",
    price: 650000,
    features: [
      "1 Photographer",
      "120 - 180 Menit sesi foto",
      "Unlimited foto selama jam sesi",
      "Unlimited file (Mentah)",
      "80 file edit",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
];

const sharedVideographyTiers: PriceTier[] = [
  {
    tier: "Basic",
    price: 300000,
    features: [
      "1 Videographer",
      "60 Menit sesi video",
      "Editing video 1 Video Cinematic Teaser/Shorts (1 menit)",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Standar",
    price: 500000,
    features: [
      "1 Videographer",
      "90 - 120 Menit sesi foto",
      "1 Video Teaser Cinematic (Durasi 30 Detik)",
      "Editing Video 2 Menit (1x revisi)",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Premium",
    price: 800000,
    features: [
      "1 Videographer",
      "120 - 180 Menit sesi foto",
      "1 Video Teaser Cinematic (Durasi 30 Detik)",
      "Editing Video 3 Menit (3x revisi)",
      "Cinematic + storytelling",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
];

const sharedComboTiers: PriceTier[] = [
  {
    tier: "Basic",
    price: 550000,
    features: [
      "1 Photographer + 1 Videographer",
      "Durasi max 1 jam 30 menit",
      "Foto all file (30 file edit) & (file mentah)",
      "1 Video Cinematic Teaser/Shorts",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Standar",
    price: 850000,
    features: [
      "1 Photographer + 1 Videographer",
      "Durasi max 2 - 3 jam",
      "Foto all file (60 file edit) & (file mentah)",
      "Video edit 2 menit: 1 Video Cinematic Teaser/Shorts & 1 Video Teaser Cinematic (30 Detik)",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Premium",
    price: 1200000,
    features: [
      "1 Photographer + 1 Videographer",
      "Durasi max 4 jam",
      "Foto all file (200 file edit) & (file mentah)",
      "Video edit 3 - 5 menit: 1 Video & 1 Video Teaser Cinematic (30 Detik) (3x revisi)",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
];

// ===== WEDDING (unik — durasi & cakupan lebih besar) =====

const weddingVideographyTiers: PriceTier[] = [
  {
    tier: "Basic",
    price: 300000,
    features: [
      "1 Videographer",
      "60 Menit sesi video",
      "Moment akad / pemberkatan",
      "Editing video 1 menit",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Standar",
    price: 500000,
    features: [
      "1 Videographer",
      "90 - 120 Menit sesi foto",
      "Moment Akad & Resepsi, Detail shoot (bride)",
      "Editing Video 2 Menit (1x revisi)",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Premium",
    price: 800000,
    features: [
      "1 Videographer",
      "120 - 180 Menit sesi foto",
      "Moment Akad & Resepsi, Detail shoot (bride, cincin, dekor, family + friends bride)",
      "Editing Video 3 menit (3x revisi)",
      "Cinematic + storytelling",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
];

const weddingComboTiers: PriceTier[] = [
  {
    tier: "Basic",
    price: 850000,
    features: [
      "1 Photographer + 1 Videographer",
      "Durasi max 2 jam",
      "Foto all file (60 file edit) & (file mentah)",
      "Video edit 1 menit (akad/pemberkatan, sedikit resepsi)",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Standar",
    price: 2000000,
    features: [
      "1 Photographer + 1 Videographer",
      "Durasi max 4 jam",
      "Foto all file (150 file edit) & (file mentah)",
      "Video edit 2 menit (akad/pemberkatan & resepsi, shoot bride)",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Premium",
    price: 3000000,
    features: [
      "1 Photographer + 1 Videographer",
      "Durasi max 6 jam",
      "Foto all file (250 file edit) & (file mentah)",
      "Video edit 3 - 5 menit (3x revisi): akad/pemberkatan & resepsi, shoot bride, dekor, cincin, dll",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
];

// ===== GRADUATION (struktur unik + add-on) =====

const graduationPhotographyTiers: PriceTier[] = [
  {
    tier: "Basic",
    price: 250000,
    features: [
      "1 Photographer",
      "60 Menit sesi foto",
      "Unlimited foto selama jam sesi",
      "Unlimited file (Mentah)",
      "30 file edit",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Standar",
    price: 350000,
    features: [
      "1 Photographer",
      "90 Menit sesi foto",
      "Unlimited foto selama jam sesi",
      "Unlimited file (Mentah)",
      "50 file edit",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Premium",
    price: 550000,
    features: [
      "1 Photographer",
      "120 - 180 Menit sesi foto",
      "Unlimited foto selama jam sesi",
      "Unlimited file (Mentah)",
      "80 file edit",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
];

const graduationAddOns = [
  { label: "Ekstra waktu 30 menit", price: 50000 },
  { label: "Additional Videographer", price: 300000 },
  { label: "Ekstra Cinematic 1 menit", price: 200000 },
];

const graduationEkonomisTiers: PriceTier[] = [
  {
    tier: "Basic",
    price: 750000,
    features: [
      "2 Fotografer (1 fokus panggung, 1 fokus candid siswa/orang tua)",
      "Durasi 2 - 3 Jam",
      "1 Videografer (dokumentasi/liputan)",
      "Unlimited Photoshoot (semua foto asli diberikan)",
      "100 Foto Edit pilihan (Tone & Brightness)",
      "1 Video Dokumentasi Bersih (Durasi 3 menit)",
      "Delivery Link Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Standar",
    price: 850000,
    features: [
      "2 Fotografer + 1 Videografer",
      "Durasi 3 - 4 Jam",
      "Unlimited Photoshoot",
      "150 Foto Edit pilihan",
      "1 Video Dokumentasi Acara (Durasi 5-10 menit)",
      "Bonus: 1 Video Teaser/Reels IG/TikTok (30 detik)",
      "Delivery Link Google Drive",
      "Free Transport",
    ],
  },
  {
    tier: "Premium",
    price: 950000,
    features: [
      "2 Photographer + 1 Videographer",
      "Durasi max 5 jam",
      "Foto all file (200 file edit) & (file mentah)",
      "Video edit 3 - 10 menit: 1 Video & 1 Video Teaser Cinematic (30 Detik) (3x revisi)",
      "Delivery via Google Drive",
      "Free Transport",
    ],
  },
];

// ===== SUSUNAN KATEGORI FINAL =====

export const priceCategories: EventCategory[] = [
  {
    id: "wedding",
    label: "Wedding",
    services: [
      { id: "photography", label: "Photography", tiers: sharedPhotographyTiers },
      { id: "videography", label: "Videography", tiers: weddingVideographyTiers },
      { id: "combo", label: "Photography & Videography", tiers: weddingComboTiers },
    ],
  },
  {
    id: "prewedding",
    label: "Prewedding",
    services: [
      { id: "photography", label: "Photography", tiers: sharedPhotographyTiers },
      { id: "videography", label: "Videography", tiers: sharedVideographyTiers },
      { id: "combo", label: "Photography & Videography", tiers: sharedComboTiers },
    ],
  },
  {
    id: "engagement",
    label: "Engagement",
    services: [
      { id: "photography", label: "Photography", tiers: sharedPhotographyTiers },
      { id: "videography", label: "Videography", tiers: sharedVideographyTiers },
      { id: "combo", label: "Photography & Videography", tiers: sharedComboTiers },
    ],
  },
  {
    id: "graduation",
    label: "Graduation",
    services: [
      {
        id: "photography",
        label: "Photography",
        tiers: graduationPhotographyTiers,
        addOns: graduationAddOns,
      },
      {
        id: "ekonomis",
        label: "Ekonomis (Photo & Video)",
        tiers: graduationEkonomisTiers,
      },
    ],
  },
  {
    id: "pengajian",
    label: "Pengajian",
    services: [
      { id: "photography", label: "Photography", tiers: sharedPhotographyTiers },
      { id: "videography", label: "Videography", tiers: sharedVideographyTiers },
      { id: "combo", label: "Photography & Videography", tiers: sharedComboTiers },
    ],
  },
  {
    id: "birthday",
    label: "Birthday",
    services: [
      { id: "photography", label: "Photography", tiers: sharedPhotographyTiers },
      { id: "videography", label: "Videography", tiers: sharedVideographyTiers },
      { id: "combo", label: "Photography & Videography", tiers: sharedComboTiers },
    ],
  },
];

export function formatRupiah(price: number) {
  if (price >= 1_000_000) {
    return `Rp ${(price / 1_000_000).toLocaleString("id-ID", {
      maximumFractionDigits: 1,
    })} Jt`;
  }
  return `Rp ${price.toLocaleString("id-ID")}`;
}
