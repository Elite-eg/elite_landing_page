"use client";

import { Description, Field, Label, Switch } from "@headlessui/react";
import { cn } from "@/lib/utils";

export interface SwitchFieldProps {
  /** Already-translated label. */
  label: string;
  /** Already-translated line under the label. */
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  /** Locked in its current state, e.g. necessary cookies (always on). */
  disabled?: boolean;
  className?: string;
}

/** An on / off setting (Figma "Category" row + "toggle"): label and description, the switch on the end side. */
export function SwitchField({ label, description, checked, onChange, disabled, className }: SwitchFieldProps) {
  return (
    <Field disabled={disabled} className={cn("flex items-center gap-4", className)}>
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-caption">
        <Label className="font-medium leading-snug text-body">{label}</Label>
        {description && <Description className="leading-relaxed text-content">{description}</Description>}
      </div>

      <Switch
        checked={checked}
        onChange={onChange}
        className={cn(
          "group inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-edge p-[3px]",
          "transition-colors duration-200 ease-out-brand data-[checked]:bg-primary-dark",
          "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "size-[1.125rem] rounded-full bg-surface transition-transform duration-200 ease-out-brand motion-reduce:transition-none",
            "group-data-[checked]:translate-x-5 rtl:group-data-[checked]:-translate-x-5"
          )}
        />
      </Switch>
    </Field>
  );
}
