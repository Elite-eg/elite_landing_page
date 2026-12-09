import { isUnpaid, type AccountProfile, type Invoice, type SubDomain, type SubDomainRef } from "@/lib/account";
import type { AppLocale, LocalizedText } from "@/lib/locale";
import { planByKey, type BillingCycle, type PricedPlanKey } from "@/lib/plans";
import { orderTotals, subscriptionMonthlyPrice } from "@/lib/subscriptions";
import {
  MOCK_BILL_TO,
  MOCK_COUNTRY,
  MOCK_INVOICES,
  MOCK_PROFILE,
  MOCK_SUB_DOMAINS,
  MOCK_SYSTEMS_DOMAIN,
  type MockInvoice,
  type MockSubDomain,
} from "./accountMockData";

/** DRAFT: the account as the backend will return it, from the sample customer. Delete with this folder. */

/** An invoice line's text, as the backend will write it in the customer's language. */
const PLAN_LINES: Record<PricedPlanKey, LocalizedText> = {
  basic: { ar: "اشتراك البيروني، الباقة الأساسية", en: "Albiruni subscription, Basic plan" },
  business: { ar: "اشتراك البيروني، باقة الأعمال", en: "Albiruni subscription, Business plan" },
};

const BILLING_LINES: Record<BillingCycle, LocalizedText> = {
  monthly: { ar: "شهري", en: "monthly" },
  yearly: { ar: "سنوي", en: "yearly" },
};

const hostOf = (slug: string) => `${slug}.${MOCK_SYSTEMS_DOMAIN}`;

function toSubDomain({ slug, name, usersUsed, state, ...rest }: MockSubDomain, locale: AppLocale): SubDomain {
  const host = hostOf(slug);
  return {
    ...rest,
    ...state,
    id: slug,
    name: name[locale],
    host,
    url: `https://${host}`,
    users: { used: usersUsed, limit: planByKey(rest.plan).users },
  };
}

function subDomainRef(slug: string, locale: AppLocale): SubDomainRef {
  const subDomain = MOCK_SUB_DOMAINS.find((item) => item.slug === slug);
  return { id: slug, name: subDomain?.name[locale] ?? slug, host: hostOf(slug) };
}

function toInvoice({ subDomain, plan, billing, status, ...rest }: MockInvoice, locale: AppLocale): Invoice {
  const totals = orderTotals(MOCK_COUNTRY, plan, billing);
  const quantity = billing === "yearly" ? 12 : 1;

  return {
    ...rest,
    plan,
    billing,
    status,
    subDomain: subDomainRef(subDomain, locale),
    billTo: {
      legalName: MOCK_BILL_TO.legalName[locale],
      commercialRegister: MOCK_BILL_TO.commercialRegister,
      taxId: MOCK_BILL_TO.taxId,
      address: MOCK_BILL_TO.address[locale],
    },
    lines: [
      {
        description: `${PLAN_LINES[plan][locale]} (${BILLING_LINES[billing][locale]})`,
        quantity,
        unitPrice: subscriptionMonthlyPrice(MOCK_COUNTRY, plan, billing),
        amount: totals.price,
      },
    ],
    totals,
    balanceDue: isUnpaid(status) ? totals.total : 0,
  };
}

export function getMockProfile(locale: AppLocale): AccountProfile {
  return {
    name: MOCK_PROFILE.name[locale],
    companyName: MOCK_PROFILE.companyName[locale],
    email: MOCK_PROFILE.email,
    phone: MOCK_PROFILE.phone,
    country: MOCK_COUNTRY,
    customerSince: MOCK_PROFILE.customerSince,
  };
}

export function listMockSubDomains(locale: AppLocale): SubDomain[] {
  return MOCK_SUB_DOMAINS.map((subDomain) => toSubDomain(subDomain, locale));
}

export function listMockInvoices(locale: AppLocale): Invoice[] {
  return MOCK_INVOICES.map((invoice) => toInvoice(invoice, locale));
}

export function findMockInvoice(invoiceNumber: string, locale: AppLocale): Invoice | null {
  const invoice = MOCK_INVOICES.find((item) => item.number === invoiceNumber);
  return invoice ? toInvoice(invoice, locale) : null;
}
