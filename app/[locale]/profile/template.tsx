"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface AccountTemplateProps {
  children: ReactNode;
}

/** Re-mounted on every account page change (unlike the layout): each page rises in. */
export default function AccountTemplate({ children }: AccountTemplateProps) {
  return (
    <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="flex flex-col gap-8 sm:gap-10">
      {children}
    </motion.div>
  );
}
