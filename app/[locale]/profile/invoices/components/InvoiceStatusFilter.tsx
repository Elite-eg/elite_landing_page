"use client";

import { useTranslations } from "next-intl";
import { FilterPills } from "@/app/components/shared/FilterPills";
import { formatNumber } from "@/lib/format";
import type { InvoiceFilter } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";

export interface InvoiceStatusFilterProps {
  options: readonly InvoiceFilter[];
  counts: Record<InvoiceFilter, number>;
  value: InvoiceFilter;
  onChange: (filter: InvoiceFilter) => void;
}

/** "All" and only the statuses the customer has, each with its count. */
export function InvoiceStatusFilter({ options, counts, value, onChange }: InvoiceStatusFilterProps) {
  const t = useTranslations("profile.invoices.filter");
  const tStatus = useTranslations("profile.invoice.status");
  const locale = useAppLocale();

  return (
    <FilterPills
      size="md"
      label={t("label")}
      options={options}
      value={value}
      onChange={onChange}
      getLabel={(option) => (
        <>
          {option === "all" ? t("all") : tStatus(option)}
          <span className="ms-1.5 text-xs opacity-60">{formatNumber(counts[option], locale)}</span>
        </>
      )}
    />
  );
}
