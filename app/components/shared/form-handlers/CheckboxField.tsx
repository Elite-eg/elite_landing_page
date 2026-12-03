"use client";

import { forwardRef, useId, type ReactNode } from "react";
import { Checkbox, Description, Field, Label } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { checkPop } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { FieldFeedback } from "./FieldFeedback";

export interface CheckboxFieldProps {
  /** Already-translated label. May hold links (t.rich), e.g. to the privacy policy. */
  label: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  onBlur?: () => void;
  /** Also renders a hidden input, so native form data includes the value. */
  name?: string;
  /** Already-translated error message. */
  error?: string;
  disabled?: boolean;
  /** "inline" (default): box then label, e.g. a consent line. "tile": one option of a group in a grey tile. */
  variant?: CheckboxVariant;
  className?: string;
}

/**
 * - inline: navy box with the label beside it
 * - tile:   grey tile, label on the start side and an orange box at the end (Figma project request "who will use
 *           it?"); the label covers the tile, so the whole tile toggles
 */
export type CheckboxVariant = "inline" | "tile";

const VARIANT_CLASSES: Record<CheckboxVariant, { row: string; box: string; label: string; checked: string }> = {
  inline: {
    row: "flex items-start gap-2.5",
    box: "mt-0.5",
    label: "text-caption leading-relaxed text-ink-700",
    checked: "border-primary-dark bg-primary-dark text-surface",
  },
  tile: {
    row:
      "relative flex flex-row-reverse items-center justify-between gap-3 rounded-xl bg-surface-alt px-4 py-3.5 " +
      "transition-colors duration-200 hover:bg-surface-muted",
    box: "",
    label: "text-caption font-medium text-body after:absolute after:inset-0 after:rounded-xl",
    checked: "border-secondary bg-secondary text-surface",
  },
};

/**
 * Checkbox with its label (Figma "Checkbox": 20px box with a white check when ticked). Controlled, so with
 * react-hook-form use a Controller.
 */
export const CheckboxField = forwardRef<HTMLElement, CheckboxFieldProps>(function CheckboxField(
  { label, checked, onChange, onBlur, name, error, disabled, variant = "inline", className },
  ref
) {
  const feedbackId = useId();
  const styles = VARIANT_CLASSES[variant];

  return (
    <Field disabled={disabled} className={cn("w-full", className)}>
      <div className={styles.row}>
        <Checkbox
          ref={ref}
          checked={checked}
          onChange={onChange}
          onBlur={onBlur}
          name={name}
          aria-invalid={error ? true : undefined}
          className={cn(
            // The fill fades in, the box dips slightly while pressed, the check pops (checkPop).
            "relative z-10 grid size-5 shrink-0 cursor-pointer place-items-center rounded-md border transition duration-200",
            "active:scale-90 motion-reduce:transform-none data-[disabled]:cursor-not-allowed data-[disabled]:opacity-60",
            styles.box,
            checked
              ? styles.checked
              : error
                ? "border-danger bg-surface"
                : "border-edge bg-surface hover:border-primary/40"
          )}
        >
          <AnimatePresence initial={false}>
            {checked && (
              <motion.span key="check" variants={checkPop} initial="hidden" animate="visible" exit="hidden" className="grid">
                <FiCheck className="size-3.5" strokeWidth={3} aria-hidden="true" />
              </motion.span>
            )}
          </AnimatePresence>
        </Checkbox>

        <Label className={cn("cursor-pointer data-[disabled]:cursor-not-allowed", styles.label)}>
          {label}
        </Label>
      </div>

      {/* Headless UI sets the checkbox's aria-describedby itself, from the Field's Description. */}
      <Description as="div">
        <FieldFeedback fieldId={feedbackId} error={error} />
      </Description>
    </Field>
  );
});
