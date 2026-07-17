import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          DEFAULT: "#4A0E1A", // maroon utama - samain persis dengan brand pricelist
          card: "#5A1421", // card / surface - sedikit lebih terang dari base
          elevated: "#63182A", // elevated surface (highlight card, popular package)
          border: "#7A2E3D",
        },
        ink: {
          DEFAULT: "#F6E9D2", // cream - warna teks utama (dominan, ganti dari gold)
          secondary: "#E4D2B8", // cream redup untuk secondary text (dinaikkan kontrasnya)
          muted: "#B89C89",
        },
        gold: {
          DEFAULT: "#D4AF37", // dipakai TERBATAS: tombol, ikon, aksen kecil — bukan body text
          light: "#E8CE72",
          dim: "#9A7F28",
        },
        charcoal: "#1A1A1A", // dark neutral - footer/kontras
        stone: "#5A5851", // abu-abu brand
        status: {
          available: "#3FA34D",
          pending: "#D9A441",
          full: "#B33A34",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        body: ["var(--font-montserrat)", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        widest2: "0.28em",
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      boxShadow: {
        soft: "0 8px 40px -12px rgba(0,0,0,0.6)",
        gold: "0 0 0 1px rgba(201,162,75,0.25), 0 8px 30px -10px rgba(201,162,75,0.25)",
      },
      backgroundImage: {
        "gradient-fade": "linear-gradient(180deg, rgba(74,14,26,0) 0%, #4A0E1A 100%)",
        "gold-radial": "radial-gradient(circle at 50% 0%, rgba(212,175,55,0.10), transparent 60%)",
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease forwards",
        "marquee": "marquee 30s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      maxWidth: {
        "8xl": "90rem",
      },
    },
  },
  plugins: [],
};

export default config;
