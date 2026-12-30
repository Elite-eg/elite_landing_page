"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { InvoiceRow } from "@/app/components/shared/account/InvoiceRow";
import { AnimatedHeight } from "@/app/components/shared/AnimatedHeight";
import { listItemFromEnd, listSwap, viewportOnce } from "@/lib/animations";
import type { Invoice } from "@/lib/invoices";
import { useIsRtl } from "@/lib/locale";

export interface InvoiceListBodyProps {
  invoices: readonly Invoice[];
  /** The status and page shown. A change swaps the whole list: the old rows fade out, the new ones slide in from the end side. */
  listKey: string;
}

export function InvoiceListBody({ invoices, listKey }: InvoiceListBodyProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(listRef, viewportOnce);
  const rowVariants = listItemFromEnd(useIsRtl());

  return (
    <div ref={listRef}>
      <AnimatedHeight>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={listKey} variants={listSwap} exit="exit" className="divide-y divide-edge/70">
            {invoices.map((invoice, index) => (
              <motion.li
                key={invoice.number}
                custom={index}
                variants={rowVariants}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <InvoiceRow invoice={invoice} />
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </AnimatedHeight>
    </div>
  );
}
