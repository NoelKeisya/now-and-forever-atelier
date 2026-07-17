// Data placeholder portfolio foto.
// Ganti `src` dengan path gambar asli di /public/images/portfolio/
// atau fetch dari Supabase Storage jika ingin dinamis.

export interface PortfolioItem {
  id: string;
  title: string;
  category: "Wedding" | "Commercial" | "Event" | "Documentary";
  src: string;
  aspect: "portrait" | "landscape" | "square";
}

export const portfolioPhotos: PortfolioItem[] = [
  {
    id: "p1",
    title: "Sunset Vows — Bali",
    category: "Wedding",
    src: "/images/portfolio/wedding-1.jpg",
    aspect: "portrait",
  },
  {
    id: "p2",
    title: "Behind The Lens",
    category: "Documentary",
    src: "/images/portfolio/documentary-1.jpg",
    aspect: "landscape",
  },
  {
    id: "p3",
    title: "Studio Portrait",
    category: "Commercial",
    src: "/images/portfolio/commercial-1.jpg",
    aspect: "square",
  },
  {
    id: "p4",
    title: "Concert Night",
    category: "Event",
    src: "/images/portfolio/event-1.jpg",
    aspect: "landscape",
  },
  {
    id: "p5",
    title: "Golden Hour Portrait",
    category: "Wedding",
    src: "/images/portfolio/wedding-2.jpg",
    aspect: "portrait",
  },
  {
    id: "p6",
    title: "Brand Campaign",
    category: "Commercial",
    src: "/images/portfolio/commercial-2.jpg",
    aspect: "square",
  },
  {
    id: "p7",
    title: "Corporate Gathering",
    category: "Event",
    src: "/images/portfolio/event-2.jpg",
    aspect: "landscape",
  },
  {
    id: "p8",
    title: "Everyday Stories",
    category: "Documentary",
    src: "/images/portfolio/documentary-2.jpg",
    aspect: "portrait",
  },
];

export const portfolioCategories = [
  "All",
  "Wedding",
  "Commercial",
  "Event",
  "Documentary",
] as const;
