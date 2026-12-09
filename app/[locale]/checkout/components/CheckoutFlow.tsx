"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslations } from "next-intl";
import { MainWithAside } from "@/app/components/shared/MainWithAside";
import { Stepper } from "@/app/components/shared/Stepper";
import { useCountry } from "@/app/store/useCountry";
import { fadeIn } from "@/lib/animations";
import { PaymentFlow, paymentFlowOf } from "@/lib/payments";
import { DEFAULT_PLAN, isPricedPlan, planByKey, type BillingCycle, type PlanKey } from "@/lib/plans";
import type { PlacedOrder, SubscriptionOrder } from "@/lib/subscriptions";
import { CHECKOUT_STEPS, type CheckoutStep } from "../data/checkoutData";
import { emptyCompanyValues, type CompanyValues } from "../data/companySchema";
import { ActivatedStep } from "./ActivatedStep";
import { CompanyStep } from "./CompanyStep";
import { OrderSummary } from "./OrderSummary";
import { PaymentStep } from "./PaymentStep";
import { PlanStep } from "./PlanStep";
import { TransferStep } from "./TransferStep";

interface CheckoutFlowProps {
  initialPlan: PlanKey;
  initialBilling: BillingCycle;
}

interface CompletedOrder {
  order: SubscriptionOrder;
  placed: PlacedOrder;
}

/**
 * Albiruni subscription (T-06 → P-01 → P-02 → P-03 / P-03b), one step at a time. Going back keeps what was typed; the
 * order's country is the visitor's (useCountry), so prices and payment methods follow the header switcher.
 */
export function CheckoutFlow({ initialPlan, initialBilling }: CheckoutFlowProps) {
  const tSteps = useTranslations("checkout.steps");
  const { country } = useCountry();
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState<CheckoutStep>("plan");
  const [plan, setPlan] = useState<PlanKey>(initialPlan);
  const [billing, setBilling] = useState<BillingCycle>(initialBilling);
  const [company, setCompany] = useState<CompanyValues | null>(null);
  const [completed, setCompleted] = useState<CompletedOrder | null>(null);

  // Enterprise never gets past the plan step (it opens the quote page).
  const pricedPlan = isPricedPlan(plan) ? plan : DEFAULT_PLAN;
  const maxUsers = planByKey(pricedPlan).users;
  const isActivated = completed !== null && paymentFlowOf(completed.order.method) === PaymentFlow.Online;

  const goTo = (next: CheckoutStep) => {
    setStep(next);
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  const summary = <OrderSummary plan={pricedPlan} billing={billing} onChangePlan={() => goTo("plan")} />;

  return (
    <>
      <Stepper
        steps={CHECKOUT_STEPS.map((key) => tSteps(key))}
        current={CHECKOUT_STEPS.indexOf(step)}
        isComplete={isActivated}
        label={tSteps("label")}
        doneLabel={tSteps("done")}
      />

      <motion.div key={step} variants={fadeIn} initial="hidden" animate="visible" className="mt-8">
        {step === "plan" && (
          <PlanStep
            plan={plan}
            billing={billing}
            onPlanChange={setPlan}
            onBillingChange={setBilling}
            onContinue={() => goTo("company")}
          />
        )}

        {step === "company" && (
          <MainWithAside aside={summary}>
            <CompanyStep
              maxUsers={maxUsers}
              billing={billing}
              onBillingChange={setBilling}
              defaultValues={company ?? emptyCompanyValues(maxUsers)}
              onBack={(values) => {
                setCompany(values);
                goTo("plan");
              }}
              onSubmit={(values) => {
                setCompany(values);
                goTo("payment");
              }}
            />
          </MainWithAside>
        )}

        {step === "payment" && company && (
          <MainWithAside aside={summary}>
            <PaymentStep
              order={{ plan: pricedPlan, billing, country: country.code, ...splitCompany(company) }}
              onPlaced={(order, placed) => {
                setCompleted({ order, placed });
                goTo("confirmation");
              }}
            />
          </MainWithAside>
        )}

        {step === "confirmation" &&
          completed &&
          (isActivated ? <ActivatedStep {...completed} /> : <TransferStep {...completed} />)}
      </motion.div>
    </>
  );
}

const splitCompany = ({ users, ...company }: CompanyValues) => ({ users, company });
