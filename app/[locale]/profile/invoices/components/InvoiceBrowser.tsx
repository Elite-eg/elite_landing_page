"use client";

import { useState, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { InvoiceListCard } from "@/app/components/shared/account/InvoiceListCard";
import { INVOICE_STATUSES, INVOICE_STATUS_QUERY_KEY, type InvoiceFilter, type InvoiceStatus } from "@/lib/account";
import { InvoiceListBody } from "./InvoiceListBody";
import { InvoiceStatusFilter } from "./InvoiceStatusFilter";

export interface InvoiceBrowserItem {
  number: string;
  status: InvoiceStatus;
  /** The invoice's `InvoiceRow`, rendered on the server (its dates are formatted there). */
  row: ReactNode;
}

export interface InvoiceBrowserProps {
  items: readonly InvoiceBrowserItem[];
  /** From `?status=`. */
  initialFilter: InvoiceFilter;
}

function countByFilter(items: readonly InvoiceBrowserItem[]): Record<InvoiceFilter, number> {
  const counts = Object.fromEntries(["all", ...INVOICE_STATUSES].map((filter) => [filter, 0])) as Record<InvoiceFilter, number>;
  for (const { status } of items) counts[status] += 1;
  counts.all = items.length;
  return counts;
}

/** Filters the invoices in place; the chosen status is kept in the URL (`?status=`) without reloading the page. */
export function InvoiceBrowser({ items, initialFilter }: InvoiceBrowserProps) {
  const t = useTranslations("profile.invoices");
  const counts = countByFilter(items);
  const options: InvoiceFilter[] = ["all", ...INVOICE_STATUSES.filter((status) => counts[status] > 0)];
  const [filter, setFilter] = useState<InvoiceFilter>(options.includes(initialFilter) ? initialFilter : "all");
  const shown = filter === "all" ? items : items.filter((item) => item.status === filter);

  const changeFilter = (next: InvoiceFilter) => {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === "all") url.searchParams.delete(INVOICE_STATUS_QUERY_KEY);
    else url.searchParams.set(INVOICE_STATUS_QUERY_KEY, next);
    window.history.replaceState(null, "", url);
  };

  return (
    <InvoiceListCard
      toolbar={
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <InvoiceStatusFilter options={options} counts={counts} value={filter} onChange={changeFilter} />
          <p aria-live="polite" className="shrink-0 text-caption text-content">
            {t("count", { count: shown.length })}
          </p>
        </div>
      }
    >
      <InvoiceListBody filterKey={filter} rows={shown.map(({ number, row }) => ({ key: number, row }))} />
    </InvoiceListCard>
  );
}
