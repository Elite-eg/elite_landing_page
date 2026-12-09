"use client";

import { useState, type FormEvent } from "react";
import { RadioGroup } from "@headlessui/react";
import { useTranslations } from "next-intl";
import { FormCard } from "@/app/components/shared/form-handlers/FormCard";
import { FormLayout } from "@/app/components/shared/form-handlers/FormLayout";
import { MainWithAside } from "@/app/components/shared/MainWithAside";
import { useCountry } from "@/app/store/useCountry";
import { useRouter } from "@/i18n/navigation";
import { formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { PRICING_PLANS, isPricedPlan, type BillingCycle, type PlanKey } from "@/lib/plans";
import { ROUTES } from "@/lib/routes";
import { subscriptionMonthlyPrice } from "@/lib/subscriptions";
import { SAMPLE_ACCOUNT_USAGE } from "../data/checkoutData";
import { BillingChips } from "./BillingChips";
import { CheckoutOption } from "./CheckoutOption";
import { UpgradeKeepCard } from "./UpgradeKeepCard";

interface PlanStepProps {
  plan: PlanKey;
  billing: BillingCycle;
  onPlanChange: (plan: PlanKey) => void;
  onBillingChange: (billing: BillingCycle) => void;
  /** A priced plan was confirmed; Enterprise opens the quote page instead. */
  onContinue: () => void;
}

/** T-06 · Upgrade: choose a plan. */
export function PlanStep({ plan, billing, onPlanChange, onBillingChange, onContinue }: PlanStepProps) {
  const t = useTranslations("checkout.plan");
  const tPlans = useTranslations("albiruniPricing.plans");
  const router = useRouter();
  const locale = useAppLocale();
  const { country } = useCountry();
  const [isLeaving, setIsLeaving] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isPricedPlan(plan)) {
      onContinue();
      return;
    }
    setIsLeaving(true);
    router.push(ROUTES.checkout.quote);
  };

  return (
    <MainWithAside aside={<UpgradeKeepCard />}>
      <FormCard>
        <FormLayout
          titleAs="h1"
          title={t("title")}
          subtitle={t("subtitle", SAMPLE_ACCOUNT_USAGE)}
          onSubmit={submit}
          submitLabel={t("submit")}
          submittingLabel={t("submit")}
          isSubmitting={isLeaving}
          note={<span className="block text-center">{t("note")}</span>}
        >
          <BillingChips value={billing} onChange={onBillingChange} hideLabel className="sm:col-span-2" />
          <RadioGroup
            value={plan}
            onChange={onPlanChange}
            aria-label={t("label")}
            className="flex flex-col gap-[1.125rem] sm:col-span-2"
          >
            {PRICING_PLANS.map(({ key, users, appLimit, featured }) => {
              const name = tPlans(`${key}.name`);
              return (
                <CheckoutOption
                  key={key}
                  value={key}
                  isSelected={plan === key}
                  title={featured ? t("recommended", { plan: name }) : name}
                  description={t(`descriptions.${key}`, { users, apps: appLimit ?? 0, used: SAMPLE_ACCOUNT_USAGE.apps })}
                  aside={
                    isPricedPlan(key) ? (
                      t("perMonth", { price: formatMoney(subscriptionMonthlyPrice(country.code, key, billing), country.currency, locale) })
                    ) : (
                      <span className="text-content">{t("custom")}</span>
                    )
                  }
                />
              );
            })}
          </RadioGroup>
        </FormLayout>
      </FormCard>
    </MainWithAside>
  );
}
