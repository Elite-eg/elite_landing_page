"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { sequenceConnector, sequenceMarker, sequenceStep } from "@/lib/animations";
import { useIsRtl } from "@/lib/locale";
import { cn } from "@/lib/utils";

/** `upcoming`: what the invoice waits for next (dashed, not happened yet). */
export type TimelineTone = "primary" | "warning" | "success" | "danger" | "neutral" | "upcoming";

const TONE_CLASSES: Record<TimelineTone, string> = {
  primary: "bg-primary/10 text-primary",
  warning: "bg-warning/10 text-warning",
  success: "bg-success text-surface",
  danger: "bg-danger/10 text-danger",
  neutral: "bg-surface-muted text-content",
  upcoming: "border border-dashed border-navy-200 bg-surface text-ink-400",
};

export interface InvoiceTimelineStepProps {
  /** From 0: its turn in the motion. */
  index: number;
  isLast: boolean;
  tone: TimelineTone;
  icon: ReactNode;
  children: ReactNode;
}

/** One status change: its marker pops in as the step rises, and the line to the next one draws downward. */
export function InvoiceTimelineStep({ index, isLast, tone, icon, children }: InvoiceTimelineStepProps) {
  const isRtl = useIsRtl();

  return (
    <li className="relative flex gap-3.5 pb-6 last:pb-0">
      {!isLast && (
        <motion.span
          custom={index}
          variants={sequenceConnector(isRtl)}
          aria-hidden
          className="absolute bottom-1 start-[1.0625rem] top-10 w-0.5 rounded-full bg-edge"
        />
      )}
      <motion.span
        custom={index}
        variants={sequenceMarker}
        aria-hidden
        className={cn("grid size-9 shrink-0 place-items-center rounded-full", TONE_CLASSES[tone])}
      >
        {icon}
      </motion.span>
      <motion.div custom={index} variants={sequenceStep} className="flex min-w-0 flex-col pt-1">
        {children}
      </motion.div>
    </li>
  );
}
