import { FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";

type StepState = "done" | "current" | "upcoming";

const VARIANTS = {
  /** Figma "Stepper" (free trial). Below sm only the current step keeps its visible name, so three fit a phone. */
  compact: {
    gap: "gap-2 sm:gap-3.5",
    circle: "size-7 text-xs font-semibold",
    states: {
      done: "bg-success text-surface",
      current: "bg-primary-dark text-surface",
      upcoming: "border border-edge bg-surface text-ink-400",
    },
    check: "size-3.5",
    checkStroke: 3,
    label: (state: StepState) =>
      cn("font-medium", state === "upcoming" ? "text-ink-400" : "text-body", state !== "current" && "sr-only sm:not-sr-only"),
    line: "h-0.5 rounded-full transition-colors duration-300",
  },
  /** Checkout. */
  bold: {
    gap: "gap-2 sm:gap-3",
    circle: "size-8 text-caption font-bold",
    states: {
      done: "bg-success text-white",
      current: "bg-primary text-white ring-4 ring-primary/15",
      upcoming: "border border-edge bg-surface text-content",
    },
    check: "size-4",
    checkStroke: undefined,
    label: (state: StepState) => cn("font-bold", state === "upcoming" ? "text-content" : "text-primary"),
    line: "h-px",
  },
} as const;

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
  variant?: keyof typeof VARIANTS;
}

/** Numbered circles joined by short lines (green once passed); finished steps show a check. */
export function Stepper({ steps, current, isComplete = false, label, doneLabel, variant = "compact" }: StepperProps) {
  const style = VARIANTS[variant];

  return (
    <nav aria-label={label}>
      <ol className={cn("flex items-center justify-center", style.gap)}>
        {steps.map((name, index) => {
          const state: StepState =
            index < current || (index === current && isComplete) ? "done" : index === current ? "current" : "upcoming";

          return (
            <li key={name} className={cn("flex items-center", style.gap)} aria-current={state === "current" ? "step" : undefined}>
              <span
                className={cn(
                  "grid shrink-0 place-items-center rounded-full transition-colors duration-300",
                  style.circle,
                  style.states[state]
                )}
              >
                {state === "done" ? (
                  <FiCheck className={style.check} strokeWidth={style.checkStroke} aria-hidden="true" />
                ) : (
                  index + 1
                )}
              </span>
              <span className={cn("text-caption", style.label(state))}>
                {name}
                {state === "done" && doneLabel && <span className="sr-only"> ({doneLabel})</span>}
              </span>
              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className={cn("w-6 sm:w-14", style.line, index < current ? "bg-success" : "bg-edge")}
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
