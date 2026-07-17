export interface TestimonialItem {
  id: string;
  clientName: string;
  eventType: string;
  message: string;
  rating: number;
  photo: string;
}

export const testimonials: TestimonialItem[] = [
  {
    id: "t1",
    clientName: "Alea & Danesh",
    eventType: "Wedding",
    message:
      "Tim NG Production benar-benar menangkap emosi hari pernikahan kami. Hasil videonya bikin nangis setiap nonton ulang.",
    rating: 5,
    photo: "/images/testimonials/client-1.jpg",
  },
  {
    id: "t2",
    clientName: "Raka Pratama",
    eventType: "Corporate Event",
    message:
      "Profesional dari awal koordinasi sampai hasil akhir. Tim datang tepat waktu dan hasil editing sangat rapi.",
    rating: 5,
    photo: "/images/testimonials/client-2.jpg",
  },
  {
    id: "t3",
    clientName: "Nadya Kirana",
    eventType: "Prewedding",
    message:
      "Konsepnya dieksekusi dengan sangat baik, komunikasi lancar, dan hasil fotonya jauh di atas ekspektasi kami.",
    rating: 5,
    photo: "/images/testimonials/client-3.jpg",
  },
  {
    id: "t4",
    clientName: "Studio Anantara",
    eventType: "Commercial",
    message:
      "Brand film yang dihasilkan sangat cinematic dan sesuai brief. Akan repeat order untuk campaign berikutnya.",
    rating: 5,
    photo: "/images/testimonials/client-4.jpg",
  },
];
