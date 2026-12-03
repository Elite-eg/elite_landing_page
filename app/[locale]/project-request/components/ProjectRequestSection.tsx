"use client";

import { useRef, useState } from "react";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { Container } from "@/app/components/shared/Container";
import type { SentProjectRequest } from "../data/projectRequestSchema";
import { ProjectRequestForm } from "./ProjectRequestForm";
import { ProjectRequestSuccess } from "./ProjectRequestSuccess";

/**
 * The questionnaire, swapped for its confirmation once the backend accepted the request (2xx). The form is long, so
 * the page then scrolls back up to the confirmation.
 */
export function ProjectRequestSection() {
  const [sent, setSent] = useState<SentProjectRequest | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const scrollToSection = () =>
    sectionRef.current?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });

  return (
    <section ref={sectionRef} className="bg-surface-alt pb-20 pt-2.5 sm:pb-[6.25rem]">
      <Container>
        <AnimatePresence mode="wait" onExitComplete={scrollToSection}>
          {sent ? (
            <ProjectRequestSuccess key="success" request={sent} />
          ) : (
            <ProjectRequestForm key="form" onSent={setSent} />
          )}
        </AnimatePresence>
      </Container>
    </section>
  );
}
