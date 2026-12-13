import { FiChevronRight } from "react-icons/fi";
import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import { formatNumber } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";
import type { CaseStudyTheme } from "./caseStudyThemes";

export interface FlowStepsProps {
  title: string;
  /** Step names, in order. */
  steps: string[];
  theme: CaseStudyTheme;
  className?: string;
}

/** A path every record follows (Aman Car's work order statuses): numbered pills joined by chevrons. */
export function FlowSteps({ title, steps, theme, className }: FlowStepsProps) {
  const locale = useAppLocale();

  return (
    <div className={className}>
      <Reveal>
        <h3 className="text-caption font-semibold text-content">{title}</h3>
      </Reveal>
      <RevealGroup className="mt-3">
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2.5">
          {steps.map((step, index) => (
            <li key={step}>
              <Reveal inGroup className="flex items-center gap-1.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-edge bg-surface py-1 pe-3 ps-1 text-caption font-medium text-ink-700">
                  <span
                    className={cn("grid size-6 place-items-center rounded-full text-xs font-semibold text-white", theme.solid)}
                    aria-hidden="true"
                  >
                    {formatNumber(index + 1, locale)}
                  </span>
                  {step}
                </span>
                {index < steps.length - 1 && (
                  <FiChevronRight className="size-4 shrink-0 text-ink-400 rtl:-scale-x-100" aria-hidden="true" />
                )}
              </Reveal>
            </li>
          ))}
        </ol>
      </RevealGroup>
    </div>
  );
}
