"use client";

import { Radio } from "@headlessui/react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import type { PRODUCT_TYPES } from "../data/projectRequestData";

export interface ProductTypeOptionProps {
  type: (typeof PRODUCT_TYPES)[number];
}

/** One product type tile (Figma step 1): icon tile, name and a short line. Chosen = warm tile, orange border and icon. */
export function ProductTypeOption({ type: { key, icon: Icon } }: ProductTypeOptionProps) {
  const t = useTranslations("projectRequest.productType.options");

  return (
    <Radio
      value={key}
      className={cn(
        "group flex cursor-pointer flex-col items-center gap-2 rounded-2xl border border-transparent bg-surface-alt px-3.5 py-4 text-center",
        "transition-colors duration-200 ease-out-brand hover:border-primary/20 data-[disabled]:cursor-not-allowed",
        "data-[checked]:border-secondary data-[checked]:bg-surface-warm"
      )}
    >
      <span className="rounded-lg bg-surface p-2.5 text-primary transition-colors duration-200 ease-out-brand group-data-[checked]:bg-secondary group-data-[checked]:text-surface">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <span className="text-balance font-heading text-caption font-semibold text-body">{t(`${key}.title`)}</span>
      <span className="text-xs text-content">{t(`${key}.caption`)}</span>
    </Radio>
  );
}
