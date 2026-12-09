"use client";

import type { ReactNode } from "react";
import { Description, Label, Radio } from "@headlessui/react";
import { cn } from "@/lib/utils";

interface CheckoutOptionProps {
  value: string;
  title: string;
  description: string;
  /** End of the row, e.g. the price. */
  aside?: ReactNode;
  isSelected: boolean;
  /** Fields that open under the row while it's chosen (card details). */
  children?: ReactNode;
}

/** Figma "Option/…": one choice of a Headless UI RadioGroup (plans, payment methods). */
export function CheckoutOption({ value, title, description, aside, isSelected, children }: CheckoutOptionProps) {
  return (
    <div
      className={cn(
        "rounded-[0.875rem] border transition-colors duration-200",
        // The ring doubles the border without moving the content (Figma: 2px when chosen, 1px otherwise).
        isSelected ? "border-primary bg-surface-alt ring-1 ring-primary" : "border-edge bg-surface hover:border-primary/30"
      )}
    >
      <Radio value={value} className="flex cursor-pointer items-center gap-3 rounded-[0.875rem] p-4">
        <span
          aria-hidden="true"
          className={cn(
            "size-5 shrink-0 rounded-full bg-surface transition-all duration-200",
            isSelected ? "border-[6px] border-primary-dark" : "border-[1.5px] border-edge"
          )}
        />
        <span className="min-w-0 flex-1">
          <Label as="span" className="block text-caption font-medium text-body">
            {title}
          </Label>
          <Description as="span" className="mt-0.5 block text-caption text-content">
            {description}
          </Description>
        </span>
        {aside && <span className="shrink-0 text-caption font-medium text-body">{aside}</span>}
      </Radio>
      {isSelected && children && <div className="px-4 pb-4">{children}</div>}
    </div>
  );
}
