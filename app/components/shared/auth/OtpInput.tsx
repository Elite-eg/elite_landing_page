"use client";

import { forwardRef, useId, useState, type ChangeEvent } from "react";
import { CODE_LENGTH } from "@/lib/auth";
import { toLatinDigits } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { FieldFeedback, fieldDescribedBy } from "../form-handlers/FieldFeedback";
import { FIELD_INNER_CONTROL_CLASSES } from "../form-handlers/fieldStyles";

export interface OtpInputProps {
  /** Already-translated name of the field (visually hidden: the card's subtitle says where the code went). */
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  name?: string;
  /** Already-translated error message. */
  error?: string;
  disabled?: boolean;
  className?: string;
}

/**
 * One-time code as six boxes (Figma "OTP": 56×64px, navy outline on the box being filled). One real input lies over
 * the boxes, so paste, SMS / WhatsApp autofill (`one-time-code`), Arabic digits and backspace all work as in a plain
 * field. Digits run left to right in both languages. Controlled, so with react-hook-form use a Controller.
 */
export const OtpInput = forwardRef<HTMLInputElement, OtpInputProps>(function OtpInput(
  { label, value, onChange, onBlur, name, error, disabled, className },
  ref
) {
  const inputId = useId();
  const [isFocused, setIsFocused] = useState(false);
  const activeIndex = Math.min(value.length, CODE_LENGTH - 1);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) =>
    onChange(toLatinDigits(event.target.value).replace(/\D/g, "").slice(0, CODE_LENGTH));

  return (
    <div className={cn("w-full", className)}>
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>

      <div dir="ltr" className="relative mx-auto w-fit">
        <div aria-hidden="true" className="flex gap-2 sm:gap-3">
          {Array.from({ length: CODE_LENGTH }, (_, index) => (
            <span
              key={index}
              className={cn(
                "grid h-12 w-10 place-items-center rounded-xl border bg-surface text-xl font-semibold text-body",
                "transition-colors duration-200 sm:h-16 sm:w-14 sm:text-2xl",
                error ? "border-danger" : "border-edge",
                // The box being filled carries the focus (the input over the boxes draws none).
                isFocused && index === activeIndex && (error ? "border-2" : "border-2 border-primary"),
                disabled && "opacity-60"
              )}
            >
              {value[index]}
            </span>
          ))}
        </div>

        <input
          ref={ref}
          id={inputId}
          name={name}
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            onBlur?.();
          }}
          disabled={disabled}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={CODE_LENGTH}
          spellCheck={false}
          aria-invalid={error ? true : undefined}
          aria-describedby={fieldDescribedBy(inputId, error)}
          className={cn(
            FIELD_INNER_CONTROL_CLASSES,
            "absolute inset-0 size-full cursor-text text-transparent caret-transparent selection:bg-transparent"
          )}
        />
      </div>

      <div className="flex justify-center">
        <FieldFeedback fieldId={inputId} error={error} />
      </div>
    </div>
  );
});
