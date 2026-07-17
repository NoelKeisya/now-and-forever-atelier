"use client";

import { Search } from "lucide-react";
import { jenisFilterOptions } from "@/lib/editing/status-config";

interface FilterBarProps {
  activeJenis: string;
  onJenisChange: (jenis: string) => void;
  query: string;
  onQueryChange: (query: string) => void;
}

export default function FilterBar({
  activeJenis,
  onJenisChange,
  query,
  onQueryChange,
}: FilterBarProps) {
  return (
    <div className="flex flex-col gap-5">
      {/* Search */}
      <div className="relative max-w-md">
        <Search
          size={16}
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Cari nama client, invoice, atau nomor WhatsApp..."
          className="input-field pl-11"
        />
      </div>

      {/* Filter jenis acara */}
      <div className="flex flex-wrap gap-2.5">
        <button
          type="button"
          onClick={() => onJenisChange("All")}
          className={`rounded-full border px-4 py-2 text-xs tracking-wide transition-colors duration-300 ${
            activeJenis === "All"
              ? "border-gold bg-gold/10 text-gold"
              : "border-base-border text-ink-secondary hover:border-gold/40 hover:text-ink"
          }`}
        >
          Semua
        </button>
        {jenisFilterOptions.map((jenis) => (
          <button
            key={jenis}
            type="button"
            onClick={() => onJenisChange(jenis)}
            className={`rounded-full border px-4 py-2 text-xs tracking-wide transition-colors duration-300 ${
              activeJenis === jenis
                ? "border-gold bg-gold/10 text-gold"
                : "border-base-border text-ink-secondary hover:border-gold/40 hover:text-ink"
            }`}
          >
            {jenis}
          </button>
        ))}
      </div>
    </div>
  );
}
