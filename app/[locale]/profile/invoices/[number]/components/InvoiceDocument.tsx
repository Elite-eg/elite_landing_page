import { useId } from "react";
import type { Invoice } from "@/lib/account";
import { InvoiceDocumentHeader } from "./InvoiceDocumentHeader";
import { InvoiceLines } from "./InvoiceLines";
import { InvoiceParties } from "./InvoiceParties";
import { InvoiceTotals } from "./InvoiceTotals";

export interface InvoiceDocumentProps {
  invoice: Invoice;
}

/**
 * The invoice as a document: what prints. No scroll reveals inside it: content not yet scrolled into view would
 * print blank.
 */
export function InvoiceDocument({ invoice }: InvoiceDocumentProps) {
  const titleId = useId();

  return (
    <article
      aria-labelledby={titleId}
      className="min-w-0 rounded-3xl border border-edge bg-surface p-6 shadow-card sm:p-10 print:rounded-none print:border-0 print:p-0 print:shadow-none"
    >
      <InvoiceDocumentHeader invoice={invoice} titleId={titleId} />
      <InvoiceParties invoice={invoice} />
      <InvoiceLines lines={invoice.lines} currency={invoice.totals.currency} />
      <InvoiceTotals invoice={invoice} />
    </article>
  );
}
