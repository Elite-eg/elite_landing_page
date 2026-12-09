import type { InvoiceEvent, InvoicePayment, InvoiceStatus, SubDomainState } from "@/lib/account";
import type { CountryCode } from "@/lib/countries";
import type { LocalizedText } from "@/lib/locale";
import { PaymentMethod } from "@/lib/payments";
import type { BillingCycle, PricedPlanKey } from "@/lib/plans";

/**
 * DRAFT SAMPLE / TBD: one sample customer, shown for every signed-in account until the backend exists. Delete with
 * this folder. Its four systems tell the statuses apart: running, on trial (first invoice pending), being set up (its
 * bank transfer receipt under review) and suspended (an overdue invoice).
 */

/** TBD: the domain the Albiruni systems live under (it must share the session cookie with the site). */
export const MOCK_SYSTEMS_DOMAIN = "elitemsr.com";

export const MOCK_COUNTRY: CountryCode = "EG";

export const MOCK_PROFILE = {
  name: { ar: "أحمد حسن", en: "Ahmed Hassan" },
  companyName: { ar: "النيل لتوزيع الأغذية", en: "Nile Foods Distribution" },
  email: "ahmed@test.com",
  phone: "+20 1000000001",
  customerSince: "2025-11-04",
} satisfies Record<string, LocalizedText | string>;

export const MOCK_BILL_TO = {
  legalName: { ar: "شركة النيل لتوزيع الأغذية", en: "Nile Foods Distribution Co." },
  commercialRegister: "184552",
  taxId: "512-338-904",
  address: {
    ar: "12 شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة",
    en: "12 North 90th St., Fifth Settlement, New Cairo",
  },
} satisfies Record<string, LocalizedText | string>;

export interface MockSubDomain {
  /** Sub-domain label: `${slug}.${MOCK_SYSTEMS_DOMAIN}`. */
  slug: string;
  name: LocalizedText;
  plan: PricedPlanKey;
  billing: BillingCycle;
  usersUsed: number;
  apps: number;
  createdAt: string;
  lastActiveAt?: string;
  state: SubDomainState;
}

export const MOCK_SUB_DOMAINS: readonly MockSubDomain[] = [
  {
    slug: "nilefoods",
    name: { ar: "المقر الرئيسي · القاهرة", en: "Cairo head office" },
    plan: "business",
    billing: "yearly",
    usersUsed: 18,
    apps: 9,
    createdAt: "2025-11-04T07:00:00Z",
    lastActiveAt: "2026-12-09T08:42:00Z",
    state: { status: "active", renewsOn: "2027-11-04" },
  },
  {
    slug: "nilefoods-alex",
    name: { ar: "فرع الإسكندرية", en: "Alexandria branch" },
    plan: "basic",
    billing: "monthly",
    usersUsed: 4,
    apps: 3,
    createdAt: "2026-03-20T08:30:00Z",
    lastActiveAt: "2026-11-30T17:55:00Z",
    state: { status: "suspended", suspendedAt: "2026-12-01T07:00:00Z", invoiceNumber: "INV-2026-0139" },
  },
  {
    slug: "nilefoods-tanta",
    name: { ar: "فرع طنطا", en: "Tanta branch" },
    plan: "basic",
    billing: "monthly",
    usersUsed: 2,
    apps: 3,
    createdAt: "2026-12-04T10:20:00Z",
    lastActiveAt: "2026-12-08T14:05:00Z",
    state: { status: "trial", trialEndsOn: "2026-12-18", invoiceNumber: "INV-2026-0150" },
  },
  {
    slug: "nilefoods-assiut",
    name: { ar: "فرع أسيوط", en: "Assiut branch" },
    plan: "business",
    billing: "monthly",
    usersUsed: 0,
    apps: 6,
    createdAt: "2026-12-09T07:10:00Z",
    state: { status: "provisioning", invoiceNumber: "INV-2026-0151" },
  },
];

export interface MockInvoice {
  number: string;
  /** A MOCK_SUB_DOMAINS slug. */
  subDomain: string;
  plan: PricedPlanKey;
  billing: BillingCycle;
  status: InvoiceStatus;
  issuedAt: string;
  dueOn: string;
  period: { from: string; to: string };
  payment?: InvoicePayment;
  history: InvoiceEvent[];
}

/** Newest first. */
export const MOCK_INVOICES: readonly MockInvoice[] = [
  {
    number: "INV-2026-0151",
    subDomain: "nilefoods-assiut",
    plan: "business",
    billing: "monthly",
    status: "review",
    issuedAt: "2026-12-09T07:10:00Z",
    dueOn: "2026-12-16",
    period: { from: "2026-12-09", to: "2027-01-08" },
    payment: { method: PaymentMethod.BankTransfer, reference: "INV-2026-0151" },
    history: [
      { type: "issued", at: "2026-12-09T07:10:00Z" },
      { type: "receiptSent", at: "2026-12-09T07:38:00Z" },
    ],
  },
  {
    number: "INV-2026-0150",
    subDomain: "nilefoods-tanta",
    plan: "basic",
    billing: "monthly",
    status: "pending",
    issuedAt: "2026-12-04T10:30:00Z",
    dueOn: "2026-12-18",
    period: { from: "2026-12-18", to: "2027-01-17" },
    history: [
      { type: "issued", at: "2026-12-04T10:30:00Z" },
      { type: "reminderSent", at: "2026-12-08T08:00:00Z" },
    ],
  },
  {
    number: "INV-2026-0147",
    subDomain: "nilefoods",
    plan: "business",
    billing: "yearly",
    status: "paid",
    issuedAt: "2026-11-04T07:00:00Z",
    dueOn: "2026-11-11",
    period: { from: "2026-11-04", to: "2027-11-03" },
    payment: { method: PaymentMethod.Card, last4: "4242", reference: "PAY-8F3K21" },
    history: [
      { type: "issued", at: "2026-11-04T07:00:00Z" },
      { type: "paid", at: "2026-11-05T12:24:00Z" },
    ],
  },
  {
    number: "INV-2026-0139",
    subDomain: "nilefoods-alex",
    plan: "basic",
    billing: "monthly",
    status: "overdue",
    issuedAt: "2026-11-20T07:00:00Z",
    dueOn: "2026-11-30",
    period: { from: "2026-11-20", to: "2026-12-19" },
    history: [
      { type: "issued", at: "2026-11-20T07:00:00Z" },
      { type: "reminderSent", at: "2026-11-27T08:00:00Z" },
      { type: "overdue", at: "2026-12-01T07:00:00Z" },
    ],
  },
  {
    number: "INV-2026-0131",
    subDomain: "nilefoods-alex",
    plan: "basic",
    billing: "monthly",
    status: "paid",
    issuedAt: "2026-10-20T07:00:00Z",
    dueOn: "2026-10-30",
    period: { from: "2026-10-20", to: "2026-11-19" },
    payment: { method: PaymentMethod.Fawry, reference: "FWR-77310842" },
    history: [
      { type: "issued", at: "2026-10-20T07:00:00Z" },
      { type: "paid", at: "2026-10-22T09:47:00Z" },
    ],
  },
  {
    number: "INV-2026-0124",
    subDomain: "nilefoods-alex",
    plan: "basic",
    billing: "monthly",
    status: "paid",
    issuedAt: "2026-09-20T06:00:00Z",
    dueOn: "2026-09-30",
    period: { from: "2026-09-20", to: "2026-10-19" },
    payment: { method: PaymentMethod.InstaPay, reference: "IPN-5521904" },
    history: [
      { type: "issued", at: "2026-09-20T06:00:00Z" },
      { type: "paid", at: "2026-09-21T13:15:00Z" },
    ],
  },
  {
    number: "INV-2026-0118",
    subDomain: "nilefoods-alex",
    plan: "basic",
    billing: "monthly",
    status: "refunded",
    issuedAt: "2026-08-20T06:00:00Z",
    dueOn: "2026-08-30",
    period: { from: "2026-08-20", to: "2026-09-19" },
    payment: { method: PaymentMethod.Card, last4: "4242", reference: "PAY-2M7Q90" },
    history: [
      { type: "issued", at: "2026-08-20T06:00:00Z" },
      { type: "paid", at: "2026-08-20T10:05:00Z" },
      { type: "refunded", at: "2026-08-24T11:30:00Z" },
    ],
  },
  {
    number: "INV-2025-0088",
    subDomain: "nilefoods",
    plan: "business",
    billing: "yearly",
    status: "paid",
    issuedAt: "2025-11-04T07:00:00Z",
    dueOn: "2025-11-11",
    period: { from: "2025-11-04", to: "2026-11-03" },
    payment: { method: PaymentMethod.Card, last4: "4242", reference: "PAY-4C9T55" },
    history: [
      { type: "issued", at: "2025-11-04T07:00:00Z" },
      { type: "paid", at: "2025-11-04T15:40:00Z" },
    ],
  },
];
