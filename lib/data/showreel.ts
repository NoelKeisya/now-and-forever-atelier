// Data placeholder showreel video.
// Ganti `src` dengan path video asli di /public/videos/ atau URL hosting (YouTube/Vimeo/Supabase Storage).

export interface ShowreelItem {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  videoSrc: string;
}

export const showreelVideos: ShowreelItem[] = [
  {
    id: "v1",
    title: "Alea & Danesh — Wedding Film",
    category: "Wedding",
    thumbnail: "/images/portfolio/wedding-video-1.jpg",
    videoSrc: "/videos/showreel-wedding.mp4",
  },
  {
    id: "v2",
    title: "Nusantara Brand Film",
    category: "Commercial",
    thumbnail: "/images/portfolio/commercial-video-1.jpg",
    videoSrc: "/videos/showreel-commercial.mp4",
  },
  {
    id: "v3",
    title: "Jakarta Music Festival",
    category: "Event",
    thumbnail: "/images/portfolio/event-video-1.jpg",
    videoSrc: "/videos/showreel-event.mp4",
  },
];
