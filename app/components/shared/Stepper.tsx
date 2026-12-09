import { FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";

type StepState = "done" | "current" | "upcoming";

const CIRCLE_STATE_CLASSES: Record<StepState, string> = {
  done: "bg-success text-surface",
  current: "bg-primary-dark text-surface",
  upcoming: "border border-edge bg-surface text-ink-400",
};

interface StepperProps {
  /** Step names, in order. */
  steps: readonly string[];
  /** Index of the active step (0-based). */
  current: number;
  /** Marks the active step as finished too (the flow succeeded). */
  isComplete?: boolean;
  /** Names the step list for screen readers. */
  label: string;
  /** Screen-reader suffix of a finished step ("done"). */
  doneLabel?: string;
}

/**
 * Figma "Stepper" (free trial, checkout): numbered circles joined by short lines (green once passed); finished steps
 * show a check. Below sm only the current step keeps its visible name, so four fit a phone.
 */
export function Stepper({ steps, current, isComplete = false, label, doneLabel }: StepperProps) {
  return (
    <nav aria-label={label}>
      <ol className="flex items-center justify-center gap-2 md:gap-3.5">
        {steps.map((name, index) => {
          const state: StepState =
            index < current || (index === current && isComplete) ? "done" : index === current ? "current" : "upcoming";

          return (
            <li
              key={name}
              className="flex items-center gap-2 md:gap-3.5"
              aria-current={state === "current" ? "step" : undefined}
            >
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full text-xs font-semibold transition-colors duration-300",
                  CIRCLE_STATE_CLASSES[state]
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
                {name}
                {state === "done" && doneLabel && <span className="sr-only"> ({doneLabel})</span>}
              </span>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-0.5 w-6 rounded-full transition-colors duration-300 md:w-14",
                    index < current ? "bg-success" : "bg-edge"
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
