import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

interface NavyHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle: string;
  /** The hero's buttons (one orange `secondary` action at most, the other `glass`). */
  children?: ReactNode;
}

/** Navy hero with start-aligned copy (Figma v4 "Agents", "Partners"). */
export function NavyHero({ eyebrow, title, subtitle, children }: NavyHeroProps) {
  return (
    <PageHero
      tone="dark"
      eyebrow={eyebrow}
      title={title}
      subtitle={subtitle}
      className="bg-primary-dark py-20 sm:py-[6.875rem]"
      contentClassName="gap-3.5"
      titleClassName="max-w-3xl"
      subtitleClassName="max-w-prose"
      actionsClassName="mt-3.5 flex flex-wrap gap-3"
    >
      {children}
    </PageHero>
  );
}
