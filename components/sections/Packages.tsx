"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { priceCategories, formatRupiah } from "@/lib/data/packages";

export default function Packages() {
  const [activeCategory, setActiveCategory] = useState(priceCategories[0].id);

  const category = useMemo(
    () => priceCategories.find((c) => c.id === activeCategory)!,
    [activeCategory]
  );

  const [activeService, setActiveService] = useState(category.services[0].id);

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId);
    const nextCategory = priceCategories.find((c) => c.id === categoryId)!;
    setActiveService(nextCategory.services[0].id);
  };

  const service =
    category.services.find((s) => s.id === activeService) ??
    category.services[0];

  return (
    <section id="services" className="section-padding bg-base">
      <div className="container-page">
        <SectionHeading
          eyebrow="Packages"
          title="Paket yang sesuai kebutuhan momen kamu"
          description="Pilih jenis acara, lalu pilih layanan — foto saja, video saja, atau paket lengkap keduanya."
          align="center"
        />

        {/* Tab kategori acara */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {priceCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`rounded-full border px-5 py-2.5 text-xs md:text-sm tracking-wide transition-colors duration-300 ${
                activeCategory === cat.id
                  ? "border-gold bg-gold text-base font-semibold"
                  : "border-base-border text-ink-secondary hover:border-gold/40 hover:text-ink"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Tab tipe layanan */}
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {category.services.map((svc) => (
            <button
              key={svc.id}
              type="button"
              onClick={() => setActiveService(svc.id)}
              className={`rounded-full px-4 py-1.5 text-xs uppercase tracking-widest2 transition-colors duration-300 ${
                activeService === svc.id
                  ? "text-ink border-b-2 border-gold"
                  : "text-ink-muted hover:text-ink-secondary"
              }`}
            >
              {svc.label}
            </button>
          ))}
        </div>

        {/* Grid pricing */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${activeService}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-center"
          >
            {service.tiers.map((tier, i) => {
              const isPopular = tier.tier === "Standar";
              return (
                <div
                  key={tier.tier}
                  className={`relative flex flex-col rounded-xl3 border p-8 md:p-10 ${
                    isPopular
                      ? "border-gold/60 bg-base-elevated shadow-gold lg:scale-105 lg:py-12"
                      : "border-base-border bg-base-card"
                  }`}
                >
                  {isPopular && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-gold px-4 py-1.5 text-[10px] font-semibold tracking-widest2 uppercase text-base">
                      <Star size={11} fill="currentColor" /> Most Popular
                    </span>
                  )}

                  <p className="eyebrow">{tier.tier}</p>
                  <p className="heading-md mt-3">{formatRupiah(tier.price)}</p>

                  <ul className="mt-8 flex-1 space-y-3.5">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-ink-secondary"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold">
                          <Check size={12} />
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={`/#booking?category=${category.id}&service=${service.id}&tier=${tier.tier}`}
                    className={`mt-10 w-full text-center ${
                      isPopular ? "btn-primary" : "btn-secondary"
                    }`}
                  >
                    Choose Plan
                  </Link>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Add-ons (khusus kategori yang punya add-on, misal Graduation) */}
        {service.addOns && (
          <div className="mt-10 mx-auto max-w-xl rounded-xl2 border border-base-border bg-base-card p-6 md:p-8">
            <p className="eyebrow mb-4">Add On</p>
            <ul className="space-y-3">
              {service.addOns.map((addon) => (
                <li
                  key={addon.label}
                  className="flex items-center justify-between text-sm text-ink-secondary"
                >
                  <span>{addon.label}</span>
                  <span className="text-ink font-medium">
                    {formatRupiah(addon.price)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-ink-muted">
          * Harga dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya.
        </p>
      </div>
    </section>
  );
}
