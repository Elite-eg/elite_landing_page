import { countryByCode, type CountryCode } from "./countries";
import type { PaymentMethod } from "./payments";
import { YEARLY_DISCOUNT, planListPrice, type BillingCycle, type PricedPlanKey } from "./plans";

/** Albiruni subscription orders, used by the checkout and checkoutService. TBD: the backend must match. */

/** Shown on the e-invoice. */
export interface CompanyInvoiceDetails {
  legalName: string;
  commercialRegister: string;
  taxId: string;
  address: string;
}

export interface SubscriptionOrder {
  plan: PricedPlanKey;
  billing: BillingCycle;
  users: number;
  /** The company's country: its currency, VAT and payment methods. */
  country: CountryCode;
  company: CompanyInvoiceDetails;
  method: PaymentMethod;
}

/** What one billing period costs (a month or a year), in the country's currency. */
export interface OrderTotals {
  currency: string;
  /** Before VAT. */
  price: number;
  /** 0.14 = 14% */
  vatRate: number;
  vat: number;
  total: number;
}

export interface PlacedOrder {
  /** Also the bank transfer reference. */
  orderNumber: string;
  totals: OrderTotals;
}

/**
 * DRAFT SAMPLE / TODO(api): the checkout's monthly rate until the backend prices orders. As in the checkout Figma, the
 * listed price is the monthly rate and yearly billing takes YEARLY_DISCOUNT off (the pricing page reads the same
 * number as the yearly rate: open item 16).
 */
export function subscriptionMonthlyPrice(country: CountryCode, plan: PricedPlanKey, billing: BillingCycle): number {
  const listPrice = planListPrice(country, plan);
  return billing === "monthly" ? listPrice : Math.round(listPrice * (1 - YEARLY_DISCOUNT));
}

export function orderTotals(country: CountryCode, plan: PricedPlanKey, billing: BillingCycle): OrderTotals {
  const { currency, vatRate } = countryByCode(country);
  const months = billing === "yearly" ? 12 : 1;
  const price = subscriptionMonthlyPrice(country, plan, billing) * months;
  const vat = Math.round(price * vatRate);
  return { currency, price, vatRate, vat, total: price + vat };
}
