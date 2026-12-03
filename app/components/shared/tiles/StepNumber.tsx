import { cn } from "@/lib/utils";

/**
 * - tile:     36px navy circle that turns orange while its `InfoTile` is hovered (agents, partners)
 * - formStep: 30px brand-navy pill that turns orange while its form step has focus (project request step cards)
 * - brand:    26px orange pill for a numbered list on navy (project request "what happens next")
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

/** Numbered step marker (Figma "circle"); the variant sets its size, colour and what turns it orange. */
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
