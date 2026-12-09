import { useTranslations } from "next-intl";
import { invoiceStatusEvent, type Invoice } from "@/lib/account";
import { formatDateTime, formatLongDate } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export interface InvoiceStatusLineProps {
  invoice: Invoice;
  className?: string;
}

/** When the invoice reached its status ("Paid on … at …"), or when it's due. */
export function InvoiceStatusLine({ invoice, className }: InvoiceStatusLineProps) {
  const t = useTranslations("profile.invoice");
  const locale = useAppLocale();
  const at = invoiceStatusEvent(invoice)?.at;
  const date = at ? formatDateTime(at, locale) : formatLongDate(invoice.dueOn, locale);

  return (
    <time dateTime={at ?? invoice.dueOn} className={cn("text-xs text-ink-400", className)}>
      {t("statusLine", { status: invoice.status, date })}
    </time>
  );
}
