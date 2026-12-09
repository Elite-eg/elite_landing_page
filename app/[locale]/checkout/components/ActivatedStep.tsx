"use client";

import { useTranslations } from "next-intl";
import { Button } from "@/app/components/shared/Button";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { SuccessPanel } from "@/app/components/shared/SuccessPanel";
import { StepList } from "@/app/components/shared/tiles/StepList";
import { formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { ROUTES } from "@/lib/routes";
import type { PlacedOrder, SubscriptionOrder } from "@/lib/subscriptions";
import { ACTIVATION_NEXT_STEPS } from "../data/checkoutData";

interface ActivatedStepProps {
  order: SubscriptionOrder;
  placed: PlacedOrder;
}

/** P-03 · Subscription activated (paid online). */
export function ActivatedStep({ order, placed }: ActivatedStepProps) {
  const t = useTranslations("checkout.activated");
  const tSummary = useTranslations("checkout.summary");
  const tPlans = useTranslations("albiruniPricing.plans");
  const locale = useAppLocale();
  const plan = tPlans(`${order.plan}.name`);

  return (
    <FormCard className="mx-auto max-w-[35rem]">
      <SuccessPanel
        as="h1"
        focusTitle
        title={t("title", { plan })}
        subtitle={t("subtitle")}
        details={[
          { label: tSummary("plan"), value: tSummary("planValue", { plan, billing: order.billing }) },
          { label: t("amountPaid"), value: formatMoney(placed.totals.total, placed.totals.currency, locale) },
          { label: t("orderNumber"), value: placed.orderNumber, ltr: true },
        ]}
      >
        <div className="text-start">
          <h2 className="mb-3.5 font-semibold text-body">{t("nextTitle")}</h2>
          <StepList items={ACTIVATION_NEXT_STEPS.map((key) => t(`next.${key}`))} />
        </div>
        <Button href={ROUTES.account.profile} variant="secondary" size="lg" fullWidth>
          {t("primary")}
        </Button>
        <Button href={ROUTES.account.invoices} variant="text" size="sm">
          {t("invoices")}
        </Button>
      </SuccessPanel>
    </FormCard>
  );
}
