"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/app/components/shared/Button";
import { formNoteLink } from "@/app/components/shared/form-handlers/formNoteLink";
import { SideCard } from "@/app/components/shared/SideCard";
import { useCountry } from "@/app/store/useCountry";
import { formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { planByKey, type BillingCycle, type PricedPlanKey } from "@/lib/plans";
import { ROUTES } from "@/lib/routes";
import { orderTotals } from "@/lib/subscriptions";
import { SummaryRows } from "./SummaryRows";

interface OrderSummaryProps {
  plan: PricedPlanKey;
  billing: BillingCycle;
  onChangePlan: () => void;
}

/** Figma "Order summary": one billing period in the visitor's currency, with VAT. */
export function OrderSummary({ plan, billing, onChangePlan }: OrderSummaryProps) {
  const t = useTranslations("checkout.summary");
  const tPlans = useTranslations("albiruniPricing.plans");
  const locale = useAppLocale();
  const { country } = useCountry();
  const { currency, price, vatRate, vat, total } = orderTotals(country.code, plan, billing);
  const money = (amount: number) => formatMoney(amount, currency, locale);

  return (
    <SideCard title={t("title")}>
      <SummaryRows
        rows={[
          { label: t("plan"), value: t("planValue", { plan: tPlans(`${plan}.name`), billing }) },
          { label: t("users"), value: t("usersValue", { count: planByKey(plan).users }) },
          { label: t("price", { billing }), value: money(price) },
          { label: t("vat", { rate: Math.round(vatRate * 100) }), value: money(vat) },
        ]}
      />
      <p className="mt-3.5 flex items-center justify-between gap-3 border-t border-edge pt-3.5 text-body">
        <span className="text-caption font-medium">{t("total", { billing })}</span>
        <span className="text-lg font-semibold">{money(total)}</span>
      </p>
      <p className="mt-3.5 text-caption text-content">{t.rich("note", { policy: formNoteLink(ROUTES.legal.refund) })}</p>
      <Button variant="text" size="sm" onClick={onChangePlan} className="mt-3.5">
        {t("changePlan")}
      </Button>
    </SideCard>
  );
}
