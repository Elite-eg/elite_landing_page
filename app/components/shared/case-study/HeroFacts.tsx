import { useTranslations } from "next-intl";
import type { CaseStudyKey } from "@/lib/projects";
import { cn } from "@/lib/utils";

export interface HeroFactsProps {
  projectKey: CaseStudyKey;
  facts: readonly string[];
  /** Label colour on the hero band. */
  labelClassName: string;
}

/**
 * Equal columns, so three facts share one row from sm and a long label wraps instead of pushing the last fact down.
 * flex-col-reverse shows each value above its label while dt stays first in the markup; justify-end (the top, in a
 * reversed column) keeps the values level when labels wrap to different line counts.
 */
export function HeroFacts({ projectKey, facts, labelClassName }: HeroFactsProps) {
  const t = useTranslations(`caseStudies.${projectKey}.hero.facts`);

  return (
    <dl className="grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3">
      {facts.map((key) => (
        <div key={key} className="flex flex-col-reverse justify-end gap-0.5">
          <dt className={cn("text-caption", labelClassName)}>{t(`${key}.label`)}</dt>
          <dd className="font-heading text-[1.625rem] font-bold leading-tight text-white">{t(`${key}.value`)}</dd>
        </div>
      ))}
    </dl>
  );
}
