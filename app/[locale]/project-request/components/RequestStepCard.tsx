import type { ReactNode } from "react";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { StepNumber } from "@/app/components/shared/tiles/StepNumber";

export interface RequestStepCardProps {
  step: number;
  title: string;
  /** Lets a group of options inside be labelled by the title (`aria-labelledby`). */
  titleId?: string;
  children: ReactNode;
}

/** Numbered question card (Figma "Step N"). */
export function RequestStepCard({ step, title, titleId, children }: RequestStepCardProps) {
  return (
    <FormCard className="group/step flex flex-col gap-4 transition-colors duration-200 focus-within:border-secondary focus-within:ring-[0.5px] focus-within:ring-secondary sm:px-7 sm:py-[1.625rem]">
      <div className="flex items-center gap-3">
        <StepNumber step={step} variant="formStep" />
        <h2 id={titleId} className="text-balance text-lg font-semibold text-body">
          {title}
        </h2>
      </div>
      {children}
    </FormCard>
  );
}
