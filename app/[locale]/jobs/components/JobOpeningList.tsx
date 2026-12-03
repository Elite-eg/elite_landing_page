"use client";

import { useRef } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { AnimatedHeight } from "@/app/components/shared/AnimatedHeight";
import { listItemFromEnd, listSwap, viewportOnce } from "@/lib/animations";
import type { JobOpening } from "../data/jobsData";
import { JobOpeningCard } from "./JobOpeningCard";
import { useIsRtl } from "@/lib/locale";

export interface JobOpeningListProps {
  jobs: JobOpening[];
  /** A change swaps the whole list (old one fades out, new rows come in). */
  filterKey: string;
  onApply: (job: JobOpening) => void;
}

export function JobOpeningList({ jobs, filterKey, onApply }: JobOpeningListProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(listRef, viewportOnce);
  const row = listItemFromEnd(useIsRtl());

  return (
    <div ref={listRef}>
      <AnimatedHeight>
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul key={filterKey} variants={listSwap} exit="exit" className="flex flex-col gap-3.5">
            {jobs.map((job, index) => (
              <motion.li
                key={job.id}
                custom={index}
                variants={row}
                initial="hidden"
                animate={isInView ? "visible" : "hidden"}
              >
                <JobOpeningCard job={job} onApply={() => onApply(job)} />
              </motion.li>
            ))}
          </motion.ul>
        </AnimatePresence>
      </AnimatedHeight>
    </div>
  );
}
