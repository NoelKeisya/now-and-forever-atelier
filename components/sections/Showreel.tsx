"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { showreelVideos, type ShowreelItem } from "@/lib/data/showreel";

export default function Showreel() {
  const [activeVideo, setActiveVideo] = useState<ShowreelItem | null>(null);

  return (
    <section id="showreel" className="section-padding bg-base-card/40">
      <div className="container-page">
        <SectionHeading
          eyebrow="Video / Showreel"
          title="Bukan sekadar rekaman — ini cerita bergerak"
          description="Kumpulan film pendek dari momen-momen yang pernah kami abadikan."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {showreelVideos.map((video, i) => (
            <motion.button
              key={video.id}
              type="button"
              onClick={() => setActiveVideo(video)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative aspect-video overflow-hidden rounded-xl2 text-left"
            >
              <Image
                src={video.thumbnail}
                alt={video.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-base/50 transition-colors duration-500 group-hover:bg-base/30" />

              <span className="absolute inset-0 flex items-center justify-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-base/60 backdrop-blur-sm transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-base">
                  <Play size={22} className="ml-0.5" fill="currentColor" />
                </span>
              </span>

              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="text-[10px] tracking-widest2 uppercase text-gold">
                  {video.category}
                </p>
                <p className="font-display text-base text-ink mt-1">
                  {video.title}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Modal player */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-10"
            onClick={() => setActiveVideo(null)}
          >
            <button
              type="button"
              aria-label="Tutup video"
              onClick={() => setActiveVideo(null)}
              className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-base-border text-ink transition-colors hover:border-gold hover:text-gold"
            >
              <X size={20} />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-4xl overflow-hidden rounded-xl2 shadow-soft"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                src={activeVideo.videoSrc}
                controls
                autoPlay
                className="w-full aspect-video bg-black"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
