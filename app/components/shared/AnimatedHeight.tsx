"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { heightTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";

export interface AnimatedHeightProps {
  children: ReactNode;
  className?: string;
}

/**
 * Animates to its content's height so what sits below (a note, the CTA, the footer) glides instead of jumping when
 * the content is swapped, e.g. filterable lists. The one deliberate height animation ("Motion" in
 * elite-design-rules.txt): transforms can't move the footer, which lives outside the page.
 * `overflow-y: clip` (not clip-path) clips vertically only, so horizontal slides stay visible, and keeps unrevealed
 * content from counting as scrollable overflow (a scrollbar flashed on <main>). -my-1 / py-1 leave room for focus rings.
 */
export function AnimatedHeight({ children, className }: AnimatedHeightProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | "auto">("auto");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    const observer = new ResizeObserver(() => setHeight(content.offsetHeight));
    observer.observe(content);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      className={cn("-my-1 overflow-y-clip", className)}
      initial={false}
      animate={{ height }}
      transition={reduceMotion ? { duration: 0 } : heightTransition}
    >
      <div ref={contentRef} className="py-1">
        {children}
      </div>
    </motion.div>
  );
}
