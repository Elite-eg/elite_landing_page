"use client";

import { motion } from "framer-motion";
import { progressTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SetupProgressBarProps {
  /** Done part, 0 to 1. */
  share: number;
  /** Already-translated name of the bar. */
  label: string;
  className?: string;
}

/**
 * Figma "progress": grey track with an orange fill growing from the start side (the track is mirrored in RTL, so the
 * fill's left origin is the right edge in Arabic).
 */
export function SetupProgressBar({ share, label, className }: SetupProgressBarProps) {
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(share * 100)}
      className={cn("h-2 overflow-hidden rounded-full bg-edge rtl:-scale-x-100", className)}
    >
      <motion.div
        className="h-full rounded-full bg-secondary"
        style={{ originX: 0 }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: share }}
        transition={progressTransition}
      />
    </div>
  );
}
