import { useTranslations } from "next-intl";
import { FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { TRIAL_STEPS, type TrialStep } from "../data/trialData";

interface TrialStepperProps {
  current: TrialStep;
}

type StepState = "done" | "current" | "upcoming";

const CIRCLE_CLASSES: Record<StepState, string> = {
  done: "bg-success text-surface",
  current: "bg-primary-dark text-surface",
  upcoming: "border border-edge bg-surface text-ink-400",
};

/**
 * Figma "Stepper": numbered circles joined by short lines (green once passed), done steps show a check. Below sm
 * only the current step keeps its visible name, so the three fit a phone.
 */
export function TrialStepper({ current }: TrialStepperProps) {
  const t = useTranslations("trial.steps");
  const currentIndex = TRIAL_STEPS.indexOf(current);

  return (
    <nav aria-label={t("label")}>
      <ol className="flex items-center justify-center gap-2 sm:gap-3.5">
        {TRIAL_STEPS.map((key, index) => {
          const state: StepState = index < currentIndex ? "done" : index === currentIndex ? "current" : "upcoming";

          return (
            <li key={key} className="flex items-center gap-2 sm:gap-3.5" aria-current={state === "current" ? "step" : undefined}>
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold transition-colors duration-300",
                  CIRCLE_CLASSES[state]
                )}
              >
                {state === "done" ? <FiCheck className="size-3.5" strokeWidth={3} aria-hidden="true" /> : index + 1}
              </span>
              <span
                className={cn(
                  "text-caption font-medium",
                  state === "upcoming" ? "text-ink-400" : "text-body",
                  state !== "current" && "sr-only sm:not-sr-only"
                )}
              >
                {t(key)}
                {state === "done" && <span className="sr-only"> ({t("done")})</span>}
              </span>
              {index < TRIAL_STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-0.5 w-6 rounded-full transition-colors duration-300 sm:w-14",
                    index < currentIndex ? "bg-success" : "bg-edge"
                  )}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
