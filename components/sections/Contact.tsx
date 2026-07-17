"use client";

import { motion } from "framer-motion";
import { MapPin, Mail, MessageCircle, Instagram } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site-config";

const contactItems = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: `+${siteConfig.whatsappNumber}`,
    href: siteConfig.social.whatsapp,
  },
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: MapPin,
    label: "Lokasi",
    value: siteConfig.address,
    href: undefined,
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@nfatelier.photovideo",
    href: siteConfig.social.instagram,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section-padding bg-base">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Punya ide? Mari kita wujudkan bersama."
              description="Diskusikan kebutuhan foto & video kamu langsung dengan tim kami. Respons cepat, tanpa basa-basi."
            />

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {contactItems.map((item, i) => {
                const Icon = item.icon;
                const content = (
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-base-border text-gold">
                      <Icon size={17} />
                    </span>
                    <div>
                      <p className="text-xs text-ink-muted">{item.label}</p>
                      <p className="text-sm text-ink mt-0.5">{item.value}</p>
                    </div>
                  </div>
                );

                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block transition-opacity hover:opacity-80"
                      >
                        {content}
                      </a>
                    ) : (
                      content
                    )}
                  </motion.div>
                );
              })}
            </div>

            <motion.a
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              href={siteConfig.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-10 inline-flex"
            >
              <MessageCircle size={16} /> Chat via WhatsApp
            </motion.a>
          </div>

          {/* Visual panel — gold radial glow, brand statement */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-[4/3] overflow-hidden rounded-xl3 border border-base-border bg-gold-radial p-10 flex items-end"
          >
            <div className="absolute inset-0 bg-base-elevated/40" />
            <p className="relative z-10 font-display text-2xl md:text-3xl text-ink leading-snug">
              &ldquo;{siteConfig.tagline}&rdquo;
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
