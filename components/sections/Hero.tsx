"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex h-[100svh] min-h-[640px] w-full items-center justify-center overflow-hidden"
    >
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/images/hero-poster.jpg"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/videos/hero-showreel.mp4" type="video/mp4" />
      </video>

      {/* Overlay gelap untuk kontras teks + nuansa maroon brand */}
      <div className="absolute inset-0 bg-gradient-to-b from-base/70 via-base/50 to-base" />
      <div className="absolute inset-0 bg-base/30 mix-blend-multiply" />

      {/* Content */}
      <div className="container-page relative z-10 flex flex-col items-center text-center">
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.1}
          className="eyebrow mb-6"
        >
          Photo &amp; Video Production House
        </motion.p>

        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.25}
          className="heading-xl max-w-4xl"
        >
          Cinematic Visual Storytelling
        </motion.h1>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.4}
          className="mt-6 text-sm md:text-base tracking-widest2 uppercase text-ink font-medium"
        >
          Wedding · Commercial · Event · Documentary
        </motion.p>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={0.55}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <Link href="/#booking" className="btn-primary min-w-[180px]">
            Book Now
          </Link>
          <Link href="/#portfolio" className="btn-secondary min-w-[180px]">
            Our Work
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-widest2 uppercase text-ink-secondary">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
