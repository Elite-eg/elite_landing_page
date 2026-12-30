import { todayIsoDate, toIsoDate } from "./format";
import { oldestOverdueInvoice, type Invoice } from "./invoices";
import type { LocalizedText } from "./locale";
import type { BillingCycle } from "./plans";
import type { Tenant, TenantStatus } from "./tenants";

/** The signed-in customer's profile (accountApi), and their systems as the account pages show them. */

export interface AccountProfile {
  name: string;
  companyName: string;
  email: string;
  /** "+201012345678": show it with `formatInternationalPhone`. */
  phone: string;
  /** Two letters; may be a country the site doesn't serve (`countryName`). */
  country: string;
  /** ISO date-time. */
  createdAt: string;
}

export type SubDomainStatus = TenantStatus;

/** A system with what its invoices tell about it: the API gives a tenant no plan and no invoice. */
export interface SubDomain extends Tenant {
  /** Undefined without a paid invoice (a free trial, a system our staff linked). */
  plan?: { name: LocalizedText; billing: BillingCycle; paidUntil: string };
  unpaidInvoiceNumber?: string;
  /** Its setup failed and the free trial can be started again. */
  canRetrySetup: boolean;
}

/** TODO(api): needs every invoice. Once `GET /invoices` has pages, the plan and the unpaid invoice must come with the tenant. */
export function toSubDomains(tenants: readonly Tenant[], invoices: readonly Invoice[]): SubDomain[] {
  // One trial per account, and a failed setup doesn't use it up.
  const hasTrialLeft = tenants.every(({ status }) => status === "failed");

  return tenants.map((tenant) => {
    const own = invoices.filter(({ system }) => system?.id === tenant.id);
    const paid = own.find(({ status }) => status === "paid");
    const unpaid = oldestOverdueInvoice(own) ?? own.find(({ status }) => status === "pending");

    return {
      ...tenant,
      plan: paid && { name: paid.planName, billing: paid.billing, paidUntil: paid.period.to },
      unpaidInvoiceNumber: unpaid?.number,
      canRetrySetup: tenant.status === "failed" && hasTrialLeft,
    };
  });
}

/** Days from today (Cairo) to the day a trial ends, never below 0. */
export function trialDaysLeft(trialEndsAt: string): number {
  const days = (Date.parse(toIsoDate(new Date(trialEndsAt))) - Date.parse(todayIsoDate())) / 86_400_000;
  return Math.max(0, Math.round(days));
}
