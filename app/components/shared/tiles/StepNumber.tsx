import { cn } from "@/lib/utils";

/**
 * - tile:     inside an `InfoTile`; turns orange while the tile is hovered
 * - formStep: on a form step card (`group/step`); turns orange while the step has focus
 * - brand:    a numbered list on navy
 */
export type StepNumberVariant = "tile" | "formStep" | "brand";

export interface StepNumberProps {
  /** Position in the sequence, from 1. */
  step: number;
  variant?: StepNumberVariant;
}

const VARIANT_CLASSES: Record<StepNumberVariant, string> = {
  tile: "size-9 bg-primary-dark text-[0.9375rem] font-semibold group-hover/tile:bg-secondary",
  formStep: "size-[1.875rem] bg-primary text-sm font-bold group-focus-within/step:bg-secondary",
  brand: "size-[1.625rem] bg-secondary text-[0.8125rem] font-bold",
};

/** Numbered step marker (Figma "circle"). */
export function StepNumber({ step, variant = "tile" }: StepNumberProps) {
  return (
    <span
      dir="ltr"
      className={cn(
        "grid shrink-0 place-items-center rounded-full text-surface transition-colors duration-300 ease-out-brand",
        VARIANT_CLASSES[variant]
      )}
    >
      {step}
    </span>
  );
}
