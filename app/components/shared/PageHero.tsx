"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { fadeInUp, heroStagger, heroTextReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";

interface PageHeroProps {
  eyebrow: ReactNode;
  /** Plain text, or rich text with line breaks (`t.rich("title", { br: hardBreak })`). */
  title: ReactNode;
  subtitle: ReactNode;
  /** "dark" on a navy band (white title). */
  tone?: "light" | "dark";
  align?: "start" | "center";
  /** Background and padding of the band (each page's Figma). */
  className: string;
  /** Spacing between the lines (`gap-*`). */
  contentClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  /** Under the subtitle: buttons, a filter, toggles. */
  children?: ReactNode;
  actionsClassName?: string;
}

/** A page's opening band, its one orchestrated entrance: eyebrow → title → subtitle → actions rise in turn. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  tone = "light",
  align = "start",
  className,
  contentClassName,
  titleClassName,
  subtitleClassName,
  children,
  actionsClassName,
}: PageHeroProps) {
  const dark = tone === "dark";

  return (
    <section className={className}>
      <Container>
        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="visible"
          className={cn("flex flex-col", align === "center" ? "items-center text-center" : "items-start", contentClassName)}
        >
          <motion.div variants={fadeInUp}>
            <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          </motion.div>

          <motion.h1
            variants={heroTextReveal}
            className={cn("text-balance text-display", dark ? "text-white" : "text-body", titleClassName)}
          >
            {title}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className={cn("text-body-lg", dark ? "text-content-dark" : "text-content", subtitleClassName)}
          >
            {subtitle}
          </motion.p>

          {children && (
            <motion.div variants={fadeInUp} className={actionsClassName}>
              {children}
            </motion.div>
          )}
        </motion.div>
      </Container>
    </section>
  );
}
