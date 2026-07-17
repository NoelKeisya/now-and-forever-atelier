"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import {
  portfolioPhotos,
  portfolioCategories,
} from "@/lib/data/portfolio";

const aspectClass = {
  portrait: "aspect-[3/4]",
  landscape: "aspect-[4/3]",
  square: "aspect-square",
};

export default function Portfolio() {
  const [active, setActive] = useState<(typeof portfolioCategories)[number]>(
    "All"
  );

  const filtered =
    active === "All"
      ? portfolioPhotos
      : portfolioPhotos.filter((item) => item.category === active);

  return (
    <section id="portfolio" className="section-padding bg-base">
      <div className="container-page">
        <SectionHeading
          eyebrow="Portfolio"
          title="Karya yang berbicara lebih dari kata"
          description="Setiap frame adalah hasil dari perencanaan matang dan kepekaan momen — dipilih dari proyek-proyek terbaik kami."
          action={
            <Link
              href="/portfolio"
              className="btn-secondary inline-flex items-center gap-2"
            >
              View All <ArrowUpRight size={16} />
            </Link>
          }
        />

        {/* Filter kategori */}
        <div className="mt-10 flex flex-wrap gap-3">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`rounded-full border px-5 py-2 text-xs tracking-widest2 uppercase transition-colors duration-300 ${
                active === cat
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-base-border text-ink-secondary hover:border-gold/40 hover:text-gold"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.figure
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5, delay: i * 0.04 }}
                className={`group relative overflow-hidden rounded-xl2 bg-base-card ${aspectClass[item.aspect]}`}
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-base/85 via-base/0 to-base/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <figcaption className="absolute bottom-0 left-0 right-0 translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-[10px] tracking-widest2 uppercase text-gold">
                    {item.category}
                  </p>
                  <p className="font-display text-sm text-ink mt-1">
                    {item.title}
                  </p>
                </figcaption>
              </motion.figure>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
