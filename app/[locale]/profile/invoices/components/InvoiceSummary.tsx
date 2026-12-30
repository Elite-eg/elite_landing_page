import { useTranslations } from "next-intl";
import { FiCalendar, FiCheckCircle, FiCreditCard } from "react-icons/fi";
import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import { formatDateTime, formatExactMoney } from "@/lib/format";
import type { InvoicesSummary } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";
import { InvoiceSummaryTile, type InvoiceSummaryTileProps } from "./InvoiceSummaryTile";

export interface InvoiceSummaryProps {
  summary: InvoicesSummary;
}

/** Balance due, the next due date and what was paid this year, over all the invoices (not the filtered ones). */
export function InvoiceSummary({ summary }: InvoiceSummaryProps) {
  const t = useTranslations("profile.invoices.summary");
  const locale = useAppLocale();
  const { currency, balance, unpaidCount, nextDue, paidThisYear } = summary;
  const money = (amount: number) => formatExactMoney(amount, currency, locale);

  const tiles: (InvoiceSummaryTileProps & { key: string })[] = [
    {
      key: "balance",
      icon: FiCreditCard,
      tone: balance > 0 ? "warning" : "success",
      label: t("balance"),
      value: money(balance),
      note: t("balanceNote", { count: unpaidCount }),
    },
    {
      key: "nextDue",
      icon: FiCalendar,
      tone: "primary",
      label: t("nextDue"),
      value: nextDue ? formatDateTime(nextDue.dueAt, locale, "date") : t("noNextDue"),
      note: nextDue ? t("nextDueNote", { number: nextDue.number, amount: money(nextDue.amount) }) : undefined,
    },
    {
      key: "paid",
      icon: FiCheckCircle,
      tone: "success",
      label: t("paid", { year: String(paidThisYear.year) }),
      value: money(paidThisYear.amount),
      note: t("paidNote", { count: paidThisYear.count }),
    },
  ];

  return (
    <RevealGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {tiles.map(({ key, ...tile }) => (
        <Reveal key={key} inGroup className="h-full">
          <InvoiceSummaryTile {...tile} />
        </Reveal>
      ))}
    </RevealGroup>
  );
}
