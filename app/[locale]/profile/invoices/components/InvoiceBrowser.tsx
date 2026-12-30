"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { InvoiceListCard } from "@/app/components/shared/account/InvoiceListCard";
import { Pagination } from "@/app/components/shared/pagination/Pagination";
import {
  INVOICES_PAGE_SIZE,
  INVOICE_STATUSES,
  invoicesHref,
  pageOfInvoices,
  parseInvoicesQuery,
  type Invoice,
  type InvoiceFilter,
  type InvoicesQuery,
} from "@/lib/invoices";
import { InvoiceListBody } from "./InvoiceListBody";
import { InvoiceStatusFilter } from "./InvoiceStatusFilter";

const INVOICE_LIST_ID = "invoice-list";

export interface InvoiceBrowserProps {
  invoices: readonly Invoice[];
}

/** Changes the URL's query in place, without asking the server for the page again. */
function replaceQuery(query: InvoicesQuery) {
  const { search } = new URL(invoicesHref(query), window.location.origin);
  window.history.replaceState(null, "", `${window.location.pathname}${search}`);
}

/** The invoices by status and page. Both live in the URL (`?status=&page=`), so a reload or a way back keeps them. */
export function InvoiceBrowser({ invoices: all }: InvoiceBrowserProps) {
  const t = useTranslations("profile.invoices");
  const { status, page, pageCount, total, counts, invoices } = pageOfInvoices(all, parseInvoicesQuery(useSearchParams()));
  const options: InvoiceFilter[] = ["all", ...INVOICE_STATUSES.filter((option) => counts[option] > 0)];

  return (
    <div id={INVOICE_LIST_ID} className="flex flex-col gap-6">
      <InvoiceListCard
        toolbar={
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <InvoiceStatusFilter
              options={options}
              counts={counts}
              value={status}
              onChange={(next) => replaceQuery({ status: next, page: 1 })}
            />
            <p aria-live="polite" className="shrink-0 text-caption text-content">
              {t("count", { count: total })}
            </p>
          </div>
        }
      >
        <InvoiceListBody listKey={`${status}-${page}`} invoices={invoices} />
      </InvoiceListCard>
      <Pagination
        page={page}
        pageCount={pageCount}
        getHref={(target) => invoicesHref({ status, page: target })}
        onPageChange={(target) => replaceQuery({ status, page: target })}
        scrollTargetId={INVOICE_LIST_ID}
        total={total}
        pageSize={INVOICES_PAGE_SIZE}
        label={t("pages")}
      />
    </div>
  );
}
