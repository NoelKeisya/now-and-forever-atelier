import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: {
    default: "NG Production — Cinematic Photo & Video",
    template: "%s — NG Production",
  },
  description:
    "NG Production — Photo & Video Production House. We capture moments, you cherish forever. Jasa foto & video profesional untuk wedding, commercial, event, dan documentary.",
  keywords: [
    "NG Production",
    "production house",
    "jasa foto video wedding",
    "videografi cinematic",
    "fotografi prewedding",
    "video commercial",
  ],
  openGraph: {
    title: "NG Production — Cinematic Photo & Video",
    description:
      "We capture moments, you cherish forever. Jasa foto & video profesional untuk wedding, commercial, event, dan documentary.",
    type: "website",
    locale: "id_ID",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${playfair.variable} ${montserrat.variable}`}>
      <body className="bg-base text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:left-4 focus:top-4 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-base focus:text-sm focus:font-semibold"
        >
          Lewati ke konten utama
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
