"use client";

import { useTranslations } from "next-intl";
import { ChoiceChips } from "@/app/components/shared/form-handlers/ChoiceChips";
import { YEARLY_DISCOUNT, isBillingCycle, type BillingCycle } from "@/lib/plans";
import { BILLING_OPTIONS } from "../data/checkoutData";

interface BillingChipsProps {
  value: BillingCycle;
  onChange: (billing: BillingCycle) => void;
  /** The plan step shows the chips without their label. */
  hideLabel?: boolean;
  className?: string;
}

export function BillingChips({ value, onChange, hideLabel, className }: BillingChipsProps) {
  const t = useTranslations("checkout.billing");

  return (
    <ChoiceChips
      label={t("label")}
      hideLabel={hideLabel}
      options={BILLING_OPTIONS.map((cycle) => ({ value: cycle, label: t(cycle, { percent: YEARLY_DISCOUNT * 100 }) }))}
      value={value}
      onChange={(next) => {
        if (isBillingCycle(next)) onChange(next);
      }}
      className={className}
    />
  );
}
