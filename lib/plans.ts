import type { CountryCode } from "./countries";

/** Albiruni plans, billing cycles and prices: the pricing page and the subscription checkout. */

export type BillingCycle = "yearly" | "monthly";

/** The first cycle is chosen when the pricing page opens. */
export const BILLING_CYCLES: readonly BillingCycle[] = ["yearly", "monthly"];

/** Yearly billing saves this share of the monthly price (the "Save 20%" chip). */
export const YEARLY_DISCOUNT = 0.2;

export const isBillingCycle = (value: unknown): value is BillingCycle => BILLING_CYCLES.includes(value as BillingCycle);

export type PlanKey = "basic" | "business" | "enterprise";

/** Plans with a listed price, which can be bought online (enterprise is priced on request). */
export type PricedPlanKey = Exclude<PlanKey, "enterprise">;

export const isPricedPlan = (key: PlanKey): key is PricedPlanKey => key !== "enterprise";

/**
 * One plan card. Its button follows from the data: priced on request → request a quote (contact page),
 * featured → start the free trial, otherwise → choose it and go on to the apps step.
 */
export interface PricingPlan {
  /** Copy: `albiruniPricing.plans.<key>`. */
  key: PlanKey;
  /** Users included ("up to"); for enterprise the number it starts above. */
  users: number;
  /** Apps the plan includes. No limit = every app. */
  appLimit?: number;
  /** "Most popular" plan: its description and features change with the sector (`plans.<key>.sectors.<sector>`). */
  featured?: boolean;
}

export const PRICING_PLANS: readonly PricingPlan[] = [
  { key: "basic", users: 5, appLimit: 3 },
  { key: "business", users: 25, featured: true },
  { key: "enterprise", users: 25 },
];

/** The plan the pricing page's apps step and the checkout start with (Figma: Business). */
export const DEFAULT_PLAN: PricedPlanKey = "business";

export const isPlanKey = (value: unknown): value is PlanKey => PRICING_PLANS.some((plan) => plan.key === value);

export const planByKey = (key: PlanKey): PricingPlan =>
  PRICING_PLANS.find((plan) => plan.key === key) ?? PRICING_PLANS[0];

/**
 * DRAFT SAMPLE / TBD: Albiruni pricing is not confirmed yet (open item 3 in elite-design-rules.txt).
 * Monthly price per plan when billed yearly, before VAT, in the country's currency.
 * EG = the Figma's preliminary prices; SA = placeholder at a 5:1 EG:SA ratio.
 */
const SAMPLE_PLAN_PRICES: Record<CountryCode, Record<PricedPlanKey, number>> = {
  EG: { basic: 1500, business: 4500 },
  SA: { basic: 300, business: 900 },
};

/** A plan's listed price before VAT (the number both Figmas show). */
export const planListPrice = (country: CountryCode, plan: PricedPlanKey): number => SAMPLE_PLAN_PRICES[country][plan];

/** Pricing page: monthly price of a plan, yearly billing as listed, monthly billing without the yearly discount. */
export function planMonthlyPrice(country: CountryCode, plan: PricedPlanKey, billing: BillingCycle): number {
  const yearlyPrice = planListPrice(country, plan);
  return billing === "yearly" ? yearlyPrice : Math.round(yearlyPrice / (1 - YEARLY_DISCOUNT));
}
