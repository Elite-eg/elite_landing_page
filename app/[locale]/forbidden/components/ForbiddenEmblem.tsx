"use client";

import { motion } from "framer-motion";
import { FiKey, FiLock } from "react-icons/fi";
import { floatLoop } from "@/lib/animations";

/**
 * Code-drawn lock (the page's one bold moment): navy gradient tile over white dots with an orange key badge, a soft
 * orange glow and a slow ping ring behind it; the tile floats gently. Decorative.
 */
export function ForbiddenEmblem() {
  return (
    <div aria-hidden="true" className="relative isolate">
      <span className="absolute -inset-8 -z-10 rounded-full bg-secondary/20 blur-3xl" />
      <span className="absolute inset-0 -z-10 rounded-[2rem] border-2 border-secondary/40 [animation-duration:2.4s] motion-safe:animate-ping" />

      <motion.div
        variants={floatLoop}
        animate="animate"
        className="relative grid size-24 place-items-center rounded-[2rem] bg-gradient-to-br from-primary to-primary-deep shadow-lift sm:size-28"
      >
        <span className="absolute inset-0 rounded-[2rem] bg-dot-grid-light opacity-40" />
        <FiLock className="relative size-10 text-white sm:size-12" strokeWidth={1.75} />
        <span className="absolute -end-2.5 -top-2.5 grid size-9 place-items-center rounded-full bg-secondary text-white shadow-glow ring-4 ring-surface-alt">
          <FiKey className="size-4" strokeWidth={2.25} />
        </span>
      </motion.div>
    </div>
  );
}
