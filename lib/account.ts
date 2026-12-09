import type { CountryCode } from "./countries";
import { todayIsoDate } from "./format";
import type { PaymentMethod } from "./payments";
import type { BillingCycle, PricedPlanKey } from "./plans";
import { ROUTES } from "./routes";
import type { CompanyInvoiceDetails, OrderTotals } from "./subscriptions";

/** The signed-in customer's account pages (overview, sub-domains, invoices) and accountService. TBD: the backend must match. */

export interface AccountProfile {
  name: string;
  companyName: string;
  email: string;
  /** International form, "+20 1000000001". */
  phone: string;
  country: CountryCode;
  /** ISO date. */
  customerSince: string;
}

/* ── Sub-domains: the customer's Albiruni systems ─────────────────────── */

interface SubDomainBase {
  id: string;
  /** The customer's own name for the system (a branch, a company). */
  name: string;
  /** "nilefoods.elitemsr.com", shown left to right. */
  host: string;
  /** Opened in a new tab. */
  url: string;
  plan: PricedPlanKey;
  billing: BillingCycle;
  users: { used: number; limit: number };
  /** Albiruni apps turned on. */
  apps: number;
  /** ISO date-times. */
  createdAt: string;
  lastActiveAt?: string;
}

/** Each status carries what its card shows; `invoiceNumber` is the invoice the system waits on. */
export type SubDomainState =
  | { status: "active"; /** ISO date. */ renewsOn: string }
  | { status: "trial"; /** ISO date: the trial's last day. */ trialEndsOn: string; invoiceNumber: string }
  | { status: "provisioning"; invoiceNumber: string }
  | { status: "suspended"; /** ISO date-time. */ suspendedAt: string; invoiceNumber: string };

export type SubDomain = SubDomainBase & SubDomainState;

export type SubDomainStatus = SubDomain["status"];

/** Where an invoice points back to. */
export type SubDomainRef = Pick<SubDomainBase, "id" | "name" | "host">;

/** Only running systems open; the others wait on setup or an invoice. */
export const canOpenSubDomain = ({ status }: SubDomain): boolean => status === "active" || status === "trial";

/** Days from today (Cairo) to a trial's last day, never below 0. */
export function trialDaysLeft(trialEndsOn: string): number {
  const days = (Date.parse(trialEndsOn) - Date.parse(todayIsoDate())) / 86_400_000;
  return Math.max(0, Math.round(days));
}

/* ── Invoices ─────────────────────────────────────────────────────────── */

/** Filter order on the invoices page. */
export const INVOICE_STATUSES = ["pending", "review", "overdue", "paid", "refunded"] as const;

/** pending: awaiting payment · review: a bank transfer receipt is being checked. */
export type InvoiceStatus = (typeof INVOICE_STATUSES)[number];

/** Money still owed on these (a transfer under review counts until it's confirmed). */
const UNPAID_STATUSES: ReadonlySet<InvoiceStatus> = new Set(["pending", "review", "overdue"]);

export const isUnpaid = (status: InvoiceStatus): boolean => UNPAID_STATUSES.has(status);

export type InvoiceEventType = "issued" | "reminderSent" | "receiptSent" | "paid" | "overdue" | "refunded";

export interface InvoiceEvent {
  type: InvoiceEventType;
  /** ISO date-time. */
  at: string;
}

export interface InvoiceLine {
  /** From the backend, in the customer's language. */
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface InvoicePayment {
  method: PaymentMethod;
  last4?: string;
  /** The gateway's or the transfer's reference. */
  reference?: string;
}

export interface Invoice {
  number: string;
  status: InvoiceStatus;
  /** ISO date-time. */
  issuedAt: string;
  /** ISO dates. */
  dueOn: string;
  period: { from: string; to: string };
  plan: PricedPlanKey;
  billing: BillingCycle;
  subDomain: SubDomainRef;
  billTo: CompanyInvoiceDetails;
  lines: InvoiceLine[];
  /** In the currency of the country billed. */
  totals: OrderTotals;
  /** What is left to pay: the total while unpaid, 0 once paid or refunded. */
  balanceDue: number;
  payment?: InvoicePayment;
  /** Oldest first; the last event set the current status. */
  history: InvoiceEvent[];
}

/** `?status=` on the invoices page. */
export const INVOICE_STATUS_QUERY_KEY = "status";

export type InvoiceFilter = "all" | InvoiceStatus;

export const isInvoiceStatus = (value: unknown): value is InvoiceStatus =>
  INVOICE_STATUSES.includes(value as InvoiceStatus);

export const parseInvoiceFilter = (value: unknown): InvoiceFilter => (isInvoiceStatus(value) ? value : "all");

/** One invoice's page. */
export const invoicePath = (invoiceNumber: string): string =>
  ROUTES.account.invoice.replace("[number]", encodeURIComponent(invoiceNumber));

/** When an event happened to the invoice (its latest of that type). */
export const invoiceEventAt = (invoice: Invoice, type: InvoiceEventType): string | undefined =>
  invoice.history.findLast((event) => event.type === type)?.at;

/** The event that set each settled status. Unpaid statuses have none: they are dated by their due date. */
const STATUS_EVENTS: Partial<Record<InvoiceStatus, InvoiceEventType>> = {
  paid: "paid",
  review: "receiptSent",
  refunded: "refunded",
};

/** The event that gave the invoice its current status (paid, receipt sent, refunded); undefined while it's unpaid. */
export function invoiceStatusEvent(invoice: Invoice): InvoiceEvent | undefined {
  const type = STATUS_EVENTS[invoice.status];
  return type && invoice.history.findLast((event) => event.type === type);
}

export interface InvoicesSummary {
  currency: string;
  balanceDue: number;
  unpaidCount: number;
  /** The unpaid invoice due soonest that isn't overdue yet. */
  nextDue?: Invoice;
  /** The oldest overdue invoice. */
  overdue?: Invoice;
  year: number;
  paidThisYear: number;
  paidThisYearCount: number;
}

/** The figures above the list. An account is billed in one currency (its country's); null without invoices. */
export function summarizeInvoices(invoices: readonly Invoice[]): InvoicesSummary | null {
  if (invoices.length === 0) return null;

  const year = Number(todayIsoDate().slice(0, 4));
  const unpaid = invoices.filter((invoice) => isUnpaid(invoice.status));
  const byDueDate = (a: Invoice, b: Invoice) => a.dueOn.localeCompare(b.dueOn);
  const paidThisYear = invoices.filter(
    (invoice) => invoice.status === "paid" && invoiceEventAt(invoice, "paid")?.startsWith(String(year))
  );

  return {
    currency: invoices[0].totals.currency,
    balanceDue: unpaid.reduce((sum, invoice) => sum + invoice.balanceDue, 0),
    unpaidCount: unpaid.length,
    nextDue: unpaid.filter((invoice) => invoice.status !== "overdue").sort(byDueDate)[0],
    overdue: unpaid.filter((invoice) => invoice.status === "overdue").sort(byDueDate)[0],
    year,
    paidThisYear: paidThisYear.reduce((sum, invoice) => sum + invoice.totals.total, 0),
    paidThisYearCount: paidThisYear.length,
  };
}
