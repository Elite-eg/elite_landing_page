"use client";

import { motion } from "framer-motion";
import { progressTransition, viewportOnce } from "@/lib/animations";
import { cn } from "@/lib/utils";

export interface UsageMeterProps {
  value: number;
  max: number;
  /** Already-translated, e.g. "18 of 25 users". */
  label: string;
  className?: string;
}

/** A thin bar filling to `value / max` as it scrolls into view. The track is mirrored in RTL, so it fills from the start side. */
export function UsageMeter({ value, max, label, className }: UsageMeterProps) {
  const share = max > 0 ? Math.min(value / max, 1) : 0;

  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
      className={cn("h-1.5 overflow-hidden rounded-full bg-edge rtl:-scale-x-100", className)}
    >
      <motion.div
        className="h-full rounded-full bg-albiruni"
        style={{ originX: 0 }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: share }}
        viewport={viewportOnce}
        transition={progressTransition}
      />
    </div>
  );
}
