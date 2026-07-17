export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: "f1",
    question: "Bagaimana cara booking jadwal?",
    answer:
      "Pilih tanggal yang tersedia (hijau) pada kalender booking di website, isi form yang muncul, lalu submit. Kamu akan otomatis diarahkan ke WhatsApp untuk konfirmasi lebih lanjut dengan admin kami.",
  },
  {
    id: "f2",
    question: "Apakah bisa request tanggal yang berstatus pending?",
    answer:
      "Bisa. Status pending berarti tanggal tersebut sedang dalam proses konfirmasi klien lain, jadi kamu tetap bisa mengajukan sebagai cadangan. Tim kami akan menginformasikan ketersediaan pastinya.",
  },
  {
    id: "f3",
    question: "Berapa lama proses editing foto & video selesai?",
    answer:
      "Untuk foto, estimasi 7-14 hari kerja. Untuk video, estimasi 14-21 hari kerja tergantung kompleksitas dan durasi acara.",
  },
  {
    id: "f4",
    question: "Apakah harga paket sudah termasuk semua biaya?",
    answer:
      "Harga paket sudah termasuk tim, peralatan, dan hasil editing. Biaya tambahan seperti transportasi luar kota atau request khusus akan diinformasikan terpisah sebelum acara.",
  },
  {
    id: "f5",
    question: "Bagaimana sistem pembayaran booking?",
    answer:
      "Booking dikonfirmasi dengan DP (down payment) sebesar 30-50% tergantung paket, sisanya dilunasi sebelum atau di hari acara. Detail akan dijelaskan admin melalui WhatsApp.",
  },
  {
    id: "f6",
    question: "Apakah bisa custom paket di luar yang tersedia?",
    answer:
      "Tentu bisa. Hubungi kami melalui WhatsApp untuk diskusi kebutuhan spesifik acara kamu, dan tim akan menyesuaikan penawaran terbaik.",
  },
];
