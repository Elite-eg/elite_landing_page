"use client";

import { useId, type ReactNode } from "react";
import { Radio, RadioGroup } from "@headlessui/react";
import { motion } from "framer-motion";
import { layoutTransition } from "@/lib/animations";
import { cn } from "@/lib/utils";

export type FilterPillsSize = "sm" | "md" | "segmented" | "inset" | "glass";

export interface FilterPillsProps<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  /** Label of a pill: text, or text plus a small extra such as a Badge (pricing "Save 20%"). */
  getLabel: (option: T) => ReactNode;
  /** Accessible name of the group, e.g. "Filter roles by department". */
  label: string;
  /**
   * "sm" = filter beside a section title (jobs), "md" = bordered pills under a hero (projects),
   * "segmented" = borderless pills inside one white bordered track (pricing billing toggle),
   * "inset" = rounded-rectangle segments in a grey track, full width on phones (a question inside a white form card:
   * project request launch market and timing),
   * "glass" = translucent bordered pills on navy with an orange indicator (solutions hero sector tabs).
   */
  size?: FilterPillsSize;
  /** E.g. while the form holding the question is sending. */
  disabled?: boolean;
}

const SIZE_CLASSES: Record<FilterPillsSize, { group: string; pill: string; indicator: string }> = {
  sm: { group: "flex flex-wrap gap-2", pill: "px-3.5 py-1.5", indicator: "inset-0" },
  /** The indicator also covers the 1px border, so the chosen pill is solid navy. */
  md: { group: "flex flex-wrap gap-2", pill: "border border-edge px-[1.125rem] py-2", indicator: "-inset-px" },
  segmented: {
    group: "inline-flex gap-1 rounded-full border border-edge bg-surface p-1",
    pill: "whitespace-nowrap bg-transparent px-[1.125rem] py-2 hover:bg-surface-alt",
    indicator: "inset-0",
  },
  inset: {
    group: "flex w-full gap-1 rounded-xl bg-surface-alt p-1 sm:inline-flex sm:w-auto",
    pill: "flex-1 rounded-lg bg-transparent px-2 py-2 text-center leading-snug hover:bg-surface-muted sm:flex-none sm:whitespace-nowrap sm:px-3.5",
    indicator: "inset-0 rounded-lg",
  },
  /** On navy: white labels on a faint white fill; the chosen pill turns orange (covers the border too). */
  glass: {
    group: "flex flex-wrap gap-2",
    pill: "border border-white/15 bg-white/[0.07] px-[1.125rem] py-2.5 text-surface hover:bg-white/[0.12] hover:text-surface",
    indicator: "-inset-px bg-secondary",
  },
};

/**
 * Filter pills (keyboard accessible radio group: arrow keys move the selection).
 * The navy indicator (orange in "glass") glides to the selected pill (shared layout animation) with the labels above
 * it. The new label turns white 100ms in, as the indicator arrives, so it never shows white on the grey pill.
 */
export function FilterPills<T extends string>({
  options,
  value,
  onChange,
  getLabel,
  label,
  size = "sm",
  disabled,
}: FilterPillsProps<T>) {
  const indicatorId = useId();

  return (
    <RadioGroup value={value} onChange={onChange} disabled={disabled} aria-label={label} className={cn("isolate", SIZE_CLASSES[size].group)}>
      {options.map((option) => (
        <Radio
          key={option}
          value={option}
          className={cn(
            "relative cursor-pointer rounded-full bg-surface-alt data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60 text-caption font-medium text-ink-700 transition-colors duration-150 hover:bg-surface-muted hover:text-primary data-[checked]:text-surface data-[checked]:delay-100",
            SIZE_CLASSES[size].pill
          )}
        >
          {({ checked }) => (
            <>
              {checked && (
                <motion.span
                  layoutId={indicatorId}
                  transition={layoutTransition}
                  className={cn("absolute z-10 rounded-full bg-primary", SIZE_CLASSES[size].indicator)}
                  aria-hidden="true"
                />
              )}
              <span className="relative z-20">{getLabel(option)}</span>
            </>
          )}
        </Radio>
      ))}
    </RadioGroup>
  );
}
