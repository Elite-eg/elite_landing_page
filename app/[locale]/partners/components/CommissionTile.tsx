"use client";

import { useTranslations } from "next-intl";
import { InfoTile } from "@/app/components/shared/tiles/InfoTile";
import { useCountry } from "@/app/store/useCountry";
import { COUNTRIES, type Country } from "@/lib/countries";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { isPricedPlan, type PlanKey, type PricedPlanKey } from "../../albiruni/pricing/data/pricingData";
import { monthlyCommission, PARTNER_COMMISSION_PERCENT } from "../data/partnersData";
import { formatNumber } from "@/lib/format";

export interface CommissionTileProps {
  plan: PlanKey;
}

/** Figma "Commission" tile. Amounts follow the header country switcher, the visitor's currency first. */
export function CommissionTile({ plan }: CommissionTileProps) {
  const t = useTranslations("partners.commission");
  const tPricing = useTranslations("albiruniPricing");
  const locale = useAppLocale();
  const { country } = useCountry();

  const money = (inCountry: Country, pricedPlan: PricedPlanKey) =>
    tPricing("money", {
      amount: formatNumber(monthlyCommission(inCountry.code, pricedPlan), locale),
      symbol: inCountry.currencySymbol[locale],
    });

  const amountsPerClient = (pricedPlan: PricedPlanKey) =>
    [
      t("perClient", { amount: money(country, pricedPlan) }),
      ...COUNTRIES.filter(({ code }) => code !== country.code).map((other) =>
        t("orAmount", { amount: money(other, pricedPlan) })
      ),
    ].join(" · ");

  const { figure, figureClassName, text } = isPricedPlan(plan)
    ? {
        figure: t("rate", { rate: PARTNER_COMMISSION_PERCENT }),
        figureClassName: "text-secondary-dark",
        text: amountsPerClient(plan),
      }
    : { figure: t("byAgreement"), figureClassName: "text-primary-dark", text: t("byAgreementText") };

  return (
    <InfoTile
      tone="muted"
      lead={<p className={cn("font-heading text-h2", figureClassName)}>{figure}</p>}
      title={t(`plans.${plan}`)}
      text={text}
    />
  );
}
