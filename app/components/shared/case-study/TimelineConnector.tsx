"use client";

import { motion } from "framer-motion";
import { growYFromTop, withDelay } from "@/lib/animations";
import { cn } from "@/lib/utils";

export interface TimelineConnectorProps {
  /** Line colour, in the project's tone. */
  className: string;
}

/** Inherits its row's reveal state (no initial/animate of its own). */
export function TimelineConnector({ className }: TimelineConnectorProps) {
  return <motion.span variants={withDelay(growYFromTop, 0.25)} className={cn("my-1.5 w-px flex-1", className)} />;
}
