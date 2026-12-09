import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { DateTimeText } from "@/app/components/shared/account/DateTimeText";
import { AddonDetailList } from "@/app/components/shared/addons/AddonDetailList";
import { usePaymentLabel } from "@/app/components/shared/addons/usePaymentLabel";
import { SideCard } from "@/app/components/shared/SideCard";
import { invoiceStatusEvent, type Invoice, type InvoiceStatus } from "@/lib/account";
import { formatLongDate } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

/** What an unsettled status means for the customer's system. */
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
  const paymentLabel = usePaymentLabel();
  const { payment, status, dueOn, subDomain } = invoice;
  const statusEvent = invoiceStatusEvent(invoice);
  const noteBox = NOTE_BOXES[status];

  const rows: { label: string; value: ReactNode }[] = [];
  if (payment) rows.push({ label: t("method"), value: paymentLabel(payment) });
  if (payment?.reference) rows.push({ label: t("reference"), value: <span dir="ltr">{payment.reference}</span> });
  rows.push(
    statusEvent
      ? { label: t("at", { event: statusEvent.type }), value: <DateTimeText value={statusEvent.at} className="whitespace-normal" /> }
      : { label: t("due"), value: formatLongDate(dueOn, locale) }
  );

  return (
    <SideCard title={t("title")}>
      <AddonDetailList items={rows} />
      {noteBox && (
        <p className={cn("mt-4 rounded-xl px-3.5 py-2.5 text-caption text-ink-700", noteBox)}>
          {t(`note.${status}`, { system: subDomain.name, date: formatLongDate(dueOn, locale) })}
        </p>
      )}
    </SideCard>
  );
}
