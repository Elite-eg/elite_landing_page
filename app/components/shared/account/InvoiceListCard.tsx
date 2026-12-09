import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";
import { INVOICE_GRID_CLASSES } from "./invoiceListStyles";

export interface InvoiceListCardProps {
  /** The list of `InvoiceRow`s (a `ul`, divided). */
  children: ReactNode;
  /** Above the column header: filters, a count. */
  toolbar?: ReactNode;
  className?: string;
}

/** White card holding invoice rows, with their column header from lg (each cell names itself to screen readers). */
export function InvoiceListCard({ children, toolbar, className }: InvoiceListCardProps) {
  const t = useTranslations("profile.invoices.columns");

  return (
    <div className={cn("overflow-hidden rounded-2xl border border-edge bg-surface shadow-card", className)}>
      {toolbar && <div className="border-b border-edge px-5 py-4 sm:px-6">{toolbar}</div>}
      <div
        aria-hidden
        className={cn(
          "hidden border-b border-edge bg-surface-alt/60 px-6 py-3 text-xs font-medium text-content lg:grid",
          INVOICE_GRID_CLASSES
        )}
      >
        <span>{t("invoice")}</span>
        <span>{t("issued")}</span>
        <span>{t("amount")}</span>
        <span>{t("status")}</span>
      </div>
      {children}
    </div>
  );
}
