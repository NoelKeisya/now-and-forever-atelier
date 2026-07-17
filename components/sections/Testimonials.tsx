"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonials" className="section-padding bg-base">
      <div className="container-page">
        <SectionHeading
          eyebrow="Testimonials"
          title="Dipercaya oleh klien-klien terbaik"
          description="Kepuasan klien adalah standar yang selalu kami jaga di setiap proyek."
          align="center"
        />

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="glass-card relative p-7 md:p-8"
            >
              <Quote className="absolute right-6 top-6 text-gold/15" size={44} />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: item.rating }).map((_, idx) => (
                  <Star
                    key={idx}
                    size={14}
                    className="text-gold"
                    fill="currentColor"
                  />
                ))}
              </div>

              <p className="text-sm md:text-base text-ink-secondary leading-relaxed relative z-10">
                &ldquo;{item.message}&rdquo;
              </p>

              <div className="mt-6 flex items-center gap-3">
                <div className="relative h-11 w-11 overflow-hidden rounded-full border border-gold/30">
                  <Image
                    src={item.photo}
                    alt={item.clientName}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-display text-sm text-ink">
                    {item.clientName}
                  </p>
                  <p className="text-xs text-ink-muted">{item.eventType}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
