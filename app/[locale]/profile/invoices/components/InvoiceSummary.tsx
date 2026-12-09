import { useTranslations } from "next-intl";
import { FiCalendar, FiCheckCircle, FiCreditCard } from "react-icons/fi";
import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import type { InvoicesSummary } from "@/lib/account";
import { formatLongDate, formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { InvoiceSummaryTile, type InvoiceSummaryTileProps } from "./InvoiceSummaryTile";

export interface InvoiceSummaryProps {
  summary: InvoicesSummary;
}

/** Balance due, the next due date and what was paid this year. */
export function InvoiceSummary({ summary }: InvoiceSummaryProps) {
  const t = useTranslations("profile.invoices.summary");
  const locale = useAppLocale();
  const { currency, balanceDue, unpaidCount, nextDue, year, paidThisYear, paidThisYearCount } = summary;
  const money = (amount: number) => formatMoney(amount, currency, locale);

  const tiles: (InvoiceSummaryTileProps & { key: string })[] = [
    {
      key: "balance",
      icon: FiCreditCard,
      tone: balanceDue > 0 ? "warning" : "success",
      label: t("balance"),
      value: money(balanceDue),
      note: t("balanceNote", { count: unpaidCount }),
    },
    {
      key: "nextDue",
      icon: FiCalendar,
      tone: "primary",
      label: t("nextDue"),
      value: nextDue ? formatLongDate(nextDue.dueOn, locale) : t("noNextDue"),
      note: nextDue ? t("nextDueNote", { number: nextDue.number, amount: money(nextDue.balanceDue) }) : undefined,
    },
    {
      key: "paid",
      icon: FiCheckCircle,
      tone: "success",
      label: t("paid", { year: String(year) }),
      value: money(paidThisYear),
      note: t("paidNote", { count: paidThisYearCount }),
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
