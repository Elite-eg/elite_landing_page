"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import toast from "react-hot-toast";
import { FiCheck, FiCopy } from "react-icons/fi";
import { checkPop } from "@/lib/animations";
import { cn } from "@/lib/utils";

export interface CopyButtonProps {
  value: string;
  /** Already-translated texts: the button's name, and the toasts after copying. */
  label: string;
  copiedMessage: string;
  errorMessage: string;
  className?: string;
}

/** How long the check mark stays. */
const COPIED_MS = 2000;

/** Round icon button copying `value`; its icon turns into a check for a moment. */
export function CopyButton({ value, label, copiedMessage, errorMessage, className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), COPIED_MS);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(copiedMessage);
    } catch {
      toast.error(errorMessage);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={label}
      className={cn(
        "relative z-10 grid size-7 shrink-0 place-items-center rounded-full text-content transition-colors duration-200 hover:bg-surface-alt hover:text-primary",
        className
      )}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={copied ? "copied" : "copy"} variants={checkPop} initial="hidden" animate="visible" exit="hidden">
          {copied ? <FiCheck aria-hidden className="size-3.5 text-success" /> : <FiCopy aria-hidden className="size-3.5" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
