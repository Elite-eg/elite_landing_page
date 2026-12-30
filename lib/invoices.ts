import type { LocalizedText } from "./locale";
import type { BillingCycle } from "./plans";
import { ROUTES } from "./routes";

/** The signed-in customer's invoices (invoicesApi) and the invoices page's URL query. */

/** Filter order on the invoices page. The API doesn't return `review` and `refunded` yet (contract v1.14). */
export const INVOICE_STATUSES = ["pending", "review", "overdue", "paid", "refunded"] as const;

/** pending: awaiting payment · review: a bank transfer receipt is being checked. */
export type InvoiceStatus = (typeof INVOICE_STATUSES)[number];

/** The API sends `issued`, `overdue` and `paid` today. */
export const INVOICE_EVENT_TYPES = ["issued", "reminderSent", "receiptSent", "paid", "overdue", "refunded"] as const;

export type InvoiceEventType = (typeof INVOICE_EVENT_TYPES)[number];

export interface InvoiceEvent {
  type: InvoiceEventType;
  /** ISO date-time. */
  at: string;
}

export interface InvoiceLine {
  description: LocalizedText;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface InvoiceTotals {
  /** Before VAT. */
  subtotal: number;
  /** 14 = 14% */
  vatRate: number;
  vat: number;
  total: number;
  paid: number;
  /** What is left to pay. */
  balance: number;
}

export type InvoicePaymentMethod = "bank_transfer" | "cash" | "card" | "wallet" | "other";

/** Copied when the invoice was issued. The details are null until the customer gives them. */
export interface InvoiceBillTo {
  companyName: string;
  commercialRegister: string | null;
  taxId: string | null;
  address: string | null;
}

export interface Invoice {
  number: string;
  status: InvoiceStatus;
  /** ISO date-times, `period` too (expected dates until the invoice is paid). */
  issuedAt: string;
  dueAt: string;
  period: { from: string; to: string };
  planName: LocalizedText;
  billing: BillingCycle;
  /** Null when the system is created after the payment; `domain` is null until it's ready. */
  system: { id: string; name: string; domain: string | null } | null;
  billTo: InvoiceBillTo;
  currency: string;
  lines: InvoiceLine[];
  totals: InvoiceTotals;
  payment: { method: InvoicePaymentMethod; reference: string | null } | null;
  /** Oldest first. */
  history: InvoiceEvent[];
}

/** The account's figures, over all its invoices. */
export interface InvoicesSummary {
  currency: string;
  balance: number;
  unpaidCount: number;
  nextDue: { number: string; amount: number; dueAt: string } | null;
  paidThisYear: { year: number; amount: number; count: number };
}

export interface InvoiceList {
  summary: InvoicesSummary;
  /** Newest first. */
  invoices: Invoice[];
}

/** One invoice's page. */
export const invoicePath = (invoiceNumber: string): string =>
  ROUTES.account.invoice.replace("[number]", encodeURIComponent(invoiceNumber));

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

/** The overdue invoice that has waited longest. */
export const oldestOverdueInvoice = (invoices: readonly Invoice[]): Invoice | undefined =>
  invoices
    .filter(({ status }) => status === "overdue")
    .sort((a, b) => Date.parse(a.dueAt) - Date.parse(b.dueAt))[0];

/* ── The invoices page's `?status=&page=` ─────────────────────────────── */

export type InvoiceFilter = "all" | InvoiceStatus;

export interface InvoicesQuery {
  status: InvoiceFilter;
  /** From 1. */
  page: number;
}

export const INVOICES_PAGE_SIZE = 10;

/** Reads the query from the URL; anything unknown falls back to its default. */
export function parseInvoicesQuery(params: Pick<URLSearchParams, "get">): InvoicesQuery {
  const page = Number.parseInt(params.get("page") ?? "", 10);

  return {
    status: INVOICE_STATUSES.find((status) => status === params.get("status")) ?? "all",
    page: page > 1 ? page : 1,
  };
}

/** Only values that differ from the defaults go into the search string. */
export function invoicesHref({ status, page }: InvoicesQuery): string {
  const params = new URLSearchParams();
  if (status !== "all") params.set("status", status);
  if (page > 1) params.set("page", String(page));

  const search = params.toString();
  return search ? `${ROUTES.account.invoices}?${search}` : ROUTES.account.invoices;
}

export interface InvoicesPage extends InvoicesQuery {
  invoices: Invoice[];
  pageCount: number;
  /** Invoices with this status, on all pages. */
  total: number;
  counts: Record<InvoiceFilter, number>;
}

/**
 * TODO(api): `GET /invoices` sends every invoice and takes no filter or page (contract v1.14), so both happen here.
 * Once it does, send the query with the request and return this shape from `invoicesApi`; the page doesn't change.
 */
export function pageOfInvoices(all: readonly Invoice[], query: InvoicesQuery): InvoicesPage {
  const counts: InvoicesPage["counts"] = { all: all.length, pending: 0, review: 0, overdue: 0, paid: 0, refunded: 0 };
  for (const { status } of all) counts[status] += 1;

  // A status the customer has no invoice with isn't offered as a filter.
  const status = counts[query.status] > 0 ? query.status : "all";
  const matching = status === "all" ? all : all.filter((invoice) => invoice.status === status);
  const pageCount = Math.max(1, Math.ceil(matching.length / INVOICES_PAGE_SIZE));
  const page = Math.min(query.page, pageCount);

  return {
    status,
    page,
    pageCount,
    total: matching.length,
    counts,
    invoices: matching.slice((page - 1) * INVOICES_PAGE_SIZE, page * INVOICES_PAGE_SIZE),
  };
}
