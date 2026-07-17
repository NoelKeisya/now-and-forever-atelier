"use client";

import { motion } from "framer-motion";

interface ProgressBarProps {
  progress: number; // 0-100
  showLabel?: boolean;
}

function getBarColor(progress: number) {
  if (progress >= 100) return "bg-status-available";
  if (progress >= 60) return "bg-gold";
  if (progress >= 25) return "bg-status-pending";
  return "bg-ink-muted";
}

export default function ProgressBar({ progress, showLabel = true }: ProgressBarProps) {
  const clamped = Math.min(100, Math.max(0, progress));

  return (
    <div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-base-elevated">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${clamped}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${getBarColor(clamped)}`}
        />
      </div>
      {showLabel && (
        <p className="mt-1.5 text-right text-xs text-ink-secondary">
          {clamped}%
        </p>
      )}
    </div>
  );
}
