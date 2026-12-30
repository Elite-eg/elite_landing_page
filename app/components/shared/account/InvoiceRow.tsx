import { useTranslations } from "next-intl";
import { FiChevronRight, FiFileText } from "react-icons/fi";
import { StretchedLink } from "@/app/components/shared/StretchedLink";
import { formatExactMoney } from "@/lib/format";
import { invoicePath, type Invoice } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { DateTimeText } from "./DateTimeText";
import { INVOICE_GRID_CLASSES } from "./invoiceListStyles";
import { InvoiceStatusBadge } from "./InvoiceStatusBadge";
import { InvoiceStatusLine } from "./InvoiceStatusLine";

export interface InvoiceRowProps {
  invoice: Invoice;
}

/**
 * One invoice in a list, opening its page (the whole row is the link). Phones: invoice and amount, then the status
 * under them; from lg the columns of `InvoiceListCard`'s header.
 */
export function InvoiceRow({ invoice }: InvoiceRowProps) {
  const t = useTranslations("profile.invoices.columns");
  const tInvoice = useTranslations("profile.invoice");
  const locale = useAppLocale();
  const { number, issuedAt, totals, currency, status, system, planName } = invoice;

  return (
    <div
      className={cn(
        "group relative grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2.5 px-5 py-4 transition-colors duration-200 hover:bg-surface-alt/70 sm:px-6",
        INVOICE_GRID_CLASSES
      )}
    >
      <div className="col-start-1 row-start-1 flex min-w-0 items-center gap-3.5">
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-xl bg-surface-alt text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-surface"
        >
          <FiFileText className="size-[1.125rem]" />
        </span>
        <div className="flex min-w-0 flex-col">
          <StretchedLink
            href={invoicePath(number)}
            className="self-start text-caption font-semibold text-body after:rounded-none sm:text-base focus-visible:after:ring-inset"
          >
            <span dir="ltr">{number}</span>
          </StretchedLink>
          <span className="truncate text-xs text-content">
            {system ? tInvoice("rowDescription", { system: system.name, plan: planName[locale] }) : planName[locale]}
          </span>
        </div>
      </div>

      <p className="hidden flex-col text-caption lg:col-start-2 lg:row-start-1 lg:flex">
        <span className="sr-only">{t("issued")}: </span>
        <DateTimeText value={issuedAt} part="date" className="text-body" />
        <DateTimeText value={issuedAt} part="time" className="text-xs text-ink-400" />
      </p>

      <p className="col-start-2 row-start-1 text-end text-caption font-semibold text-body sm:text-base lg:col-start-3 lg:text-start">
        <span className="sr-only">{t("amount")}: </span>
        {formatExactMoney(totals.total, currency, locale)}
      </p>

      <div className="col-span-2 row-start-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 ps-[3.375rem] lg:col-span-1 lg:col-start-4 lg:row-start-1 lg:flex-col lg:items-start lg:ps-0">
        <span className="sr-only">{t("status")}: </span>
        <InvoiceStatusBadge status={status} />
        <InvoiceStatusLine invoice={invoice} />
      </div>

      <FiChevronRight
        aria-hidden
        className="hidden size-4 text-ink-400 transition duration-200 ease-out-brand group-hover:translate-x-1 group-hover:text-primary rtl:-scale-x-100 rtl:group-hover:-translate-x-1 lg:col-start-5 lg:row-start-1 lg:block"
      />
    </div>
  );
}
