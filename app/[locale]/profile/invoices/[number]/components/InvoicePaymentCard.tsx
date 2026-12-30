import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { DateTimeText } from "@/app/components/shared/account/DateTimeText";
import { AddonDetailList } from "@/app/components/shared/addons/AddonDetailList";
import { SideCard } from "@/app/components/shared/SideCard";
import { formatDateTime } from "@/lib/format";
import { invoiceStatusEvent, type Invoice, type InvoiceStatus } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

/** Statuses with a note on what happens next. */
const NOTE_BOXES: Partial<Record<InvoiceStatus, string>> = {
  pending: "bg-warning/10",
  review: "bg-primary/5",
  overdue: "bg-danger/5",
};

export interface InvoicePaymentCardProps {
  invoice: Invoice;
}

/** How and when the invoice was paid (or when it's due), with a note while it isn't settled. */
export function InvoicePaymentCard({ invoice }: InvoicePaymentCardProps) {
  const t = useTranslations("profile.invoice.payment");
  const locale = useAppLocale();
  const { payment, status, dueAt } = invoice;
  const statusEvent = invoiceStatusEvent(invoice);
  const noteBox = NOTE_BOXES[status];
  const dueDate = formatDateTime(dueAt, locale, "date");

  const rows: { label: string; value: ReactNode }[] = [];
  if (payment) rows.push({ label: t("method"), value: t(`methods.${payment.method}`) });
  if (payment?.reference) rows.push({ label: t("reference"), value: <span dir="ltr">{payment.reference}</span> });
  rows.push(
    statusEvent
      ? { label: t("at", { event: statusEvent.type }), value: <DateTimeText value={statusEvent.at} className="whitespace-normal" /> }
      : { label: t("due"), value: dueDate }
  );

  return (
    <SideCard title={t("title")}>
      <AddonDetailList items={rows} />
      {noteBox && (
        <p className={cn("mt-4 rounded-xl px-3.5 py-2.5 text-caption text-ink-700", noteBox)}>
          {t(`note.${status}`, { date: dueDate })}
        </p>
      )}
    </SideCard>
  );
}
