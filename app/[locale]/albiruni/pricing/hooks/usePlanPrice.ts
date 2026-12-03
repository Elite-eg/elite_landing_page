"use client";

import { useCallback } from "react";
import { useTranslations } from "next-intl";
import { useCountry } from "@/app/store/useCountry";
import { useAppLocale } from "@/lib/locale";
import { planMonthlyPrice, type PricedPlanKey } from "../data/pricingData";
import { usePricingConfig } from "./usePricingConfig";
import { formatNumber } from "@/lib/format";

/** A plan's monthly price in the visitor's currency for the chosen billing cycle ("4,500 ج.م"). */
export function usePlanPrice() {
  const t = useTranslations("albiruniPricing");
  const locale = useAppLocale();
  const { country } = useCountry();
  const { billing } = usePricingConfig();

  return useCallback(
    (plan: PricedPlanKey) =>
      t("money", {
        amount: formatNumber(planMonthlyPrice(country.code, plan, billing), locale),
        symbol: country.currencySymbol[locale],
      }),
    [t, locale, country, billing]
  );
}
