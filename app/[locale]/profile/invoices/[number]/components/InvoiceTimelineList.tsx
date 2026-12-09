"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { viewportOnce } from "@/lib/animations";

export interface InvoiceTimelineListProps {
  /** `InvoiceTimelineStep`s: they take their motion state from this list. */
  children: ReactNode;
}

/** Plays the steps in turn once the list scrolls into view. */
export function InvoiceTimelineList({ children }: InvoiceTimelineListProps) {
  return (
    <motion.ol initial="hidden" whileInView="visible" viewport={viewportOnce} className="flex flex-col">
      {children}
    </motion.ol>
  );
}
