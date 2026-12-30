import {
  INVOICE_EVENT_TYPES,
  type Invoice,
  type InvoiceEvent,
  type InvoiceLine,
  type InvoiceList,
  type InvoicePaymentMethod,
  type InvoiceStatus,
} from "@/lib/invoices";
import type { LocalizedText } from "@/lib/locale";
import type { BillingCycle } from "@/lib/plans";
import type { ApiResponse } from "@/lib/types";
import { baseApi, dataOf } from "../baseApi";
import { API_ENDPOINTS } from "../endpoints";

/** The signed-in customer's invoices (customer portal API). */

interface InvoiceDto {
  number: string;
  status: InvoiceStatus;
  issued_at: string;
  due_at: string;
  period: { from: string; to: string };
  plan: { name: LocalizedText };
  billing_period: BillingCycle;
  system: { id: string; name: string; domain: string | null } | null;
  bill_to: { company_name: string; commercial_register: string | null; tax_id: string | null; address: string | null };
  currency: string;
  lines: (Omit<InvoiceLine, "unitPrice"> & { unit_price: number })[];
  totals: { subtotal: number; vat_rate: number; vat: number; total: number; paid: number; balance: number };
  payment: { method: InvoicePaymentMethod; reference: string | null } | null;
  history: { event: string; at: string }[];
}

interface InvoiceListDto {
  summary: {
    currency: string;
    balance: number;
    unpaid_count: number;
    next_due: { number: string; amount: number; due_at: string } | null;
    paid_this_year: { year: number; amount: number; count: number };
  };
  invoices: InvoiceDto[];
}

const isInvoiceEvent = (event: { type: string; at: string }): event is InvoiceEvent =>
  INVOICE_EVENT_TYPES.some((type) => type === event.type);

const toInvoice = ({
  issued_at,
  due_at,
  plan,
  billing_period,
  bill_to: { company_name, commercial_register, tax_id, address },
  lines,
  totals: { vat_rate, ...totals },
  history,
  ...invoice
}: InvoiceDto): Invoice => ({
  ...invoice,
  issuedAt: issued_at,
  dueAt: due_at,
  planName: plan.name,
  billing: billing_period,
  billTo: { companyName: company_name, commercialRegister: commercial_register, taxId: tax_id, address },
  lines: lines.map(({ unit_price, ...line }) => ({ ...line, unitPrice: unit_price })),
  totals: { ...totals, vatRate: vat_rate },
  // An event added to the API later has no text or icon here yet.
  history: history.map(({ event, at }) => ({ type: event, at })).filter(isInvoiceEvent),
});

export const invoicesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    /** Every invoice but the canceled ones, with the account's figures. */
    getInvoices: build.query<InvoiceList, void>({
      query: () => ({ url: API_ENDPOINTS.invoices.list }),
      transformResponse: (response: ApiResponse<InvoiceListDto>) => {
        const { summary, invoices } = dataOf(response);
        const { currency, balance, unpaid_count, next_due, paid_this_year } = summary;
        return {
          summary: {
            currency,
            balance,
            unpaidCount: unpaid_count,
            nextDue: next_due && { number: next_due.number, amount: next_due.amount, dueAt: next_due.due_at },
            paidThisYear: paid_this_year,
          },
          invoices: invoices.map(toInvoice),
        };
      },
    }),

    getInvoice: build.query<Invoice, string>({
      query: (invoiceNumber) => ({ url: API_ENDPOINTS.invoices.details(invoiceNumber) }),
      transformResponse: (response: ApiResponse<InvoiceDto>) => toInvoice(dataOf(response)),
    }),
  }),
});

export const { useGetInvoicesQuery, useGetInvoiceQuery } = invoicesApi;
