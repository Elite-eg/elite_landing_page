"use client";

import { useRef, type ReactNode } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { AnimatedHeight } from "@/app/components/shared/AnimatedHeight";
import { listItemFromEnd, listSwap, viewportOnce } from "@/lib/animations";
import { useIsRtl } from "@/lib/locale";

export interface InvoiceListBodyProps {
  rows: readonly { key: string; row: ReactNode }[];
  /** A change swaps the whole list: the old rows fade out, the new ones slide in from the end side. */
  filterKey: string;
}

export function InvoiceListBody({ rows, filterKey }: InvoiceListBodyProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(listRef, viewportOnce);
  const rowVariants = listItemFromEnd(useIsRtl());

  return (
    <div ref={listRef}>
      <AnimatedHeight>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={filterKey} variants={listSwap} exit="exit" className="divide-y divide-edge/70">
            {rows.map(({ key, row }, index) => (
              <motion.li key={key} custom={index} variants={rowVariants} initial="hidden" animate={isInView ? "visible" : "hidden"}>
                {row}
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </AnimatedHeight>
    </div>
  );
}
