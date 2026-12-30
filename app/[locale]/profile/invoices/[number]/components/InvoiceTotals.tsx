import { useTranslations } from "next-intl";
import { AddonDetailList } from "@/app/components/shared/addons/AddonDetailList";
import { formatExactMoney } from "@/lib/format";
import type { Invoice } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export interface InvoiceTotalsProps {
  invoice: Pick<Invoice, "status" | "totals" | "currency">;
}

/** Subtotal, VAT and total, then what is settled: still due (warm), paid (green) or refunded. */
export function InvoiceTotals({ invoice: { status, totals, currency } }: InvoiceTotalsProps) {
  const t = useTranslations("profile.invoice.totals");
  const locale = useAppLocale();
  const money = (amount: number) => formatExactMoney(amount, currency, locale);

  const settlement =
    totals.balance > 0
      ? { label: t("balance"), value: money(totals.balance), box: "bg-warning/10" }
      : status === "refunded"
        ? { label: t("refunded"), value: money(totals.total), box: "bg-surface-muted" }
        : { label: t("paid"), value: money(totals.paid), box: "bg-success/10" };

  return (
    <div className="ms-auto flex w-full max-w-sm flex-col gap-4 pt-6">
      <AddonDetailList
        items={[
          { label: t("subtotal"), value: money(totals.subtotal) },
          { label: t("vat", { rate: totals.vatRate }), value: money(totals.vat) },
          { label: t("total"), value: money(totals.total), emphasis: true },
        ]}
      />
      <p className={cn("flex items-baseline justify-between gap-3 rounded-xl px-4 py-3 text-caption", settlement.box)}>
        <span className="font-medium text-body">{settlement.label}</span>
        <span className="font-heading text-lg font-semibold text-body">{settlement.value}</span>
      </p>
    </div>
  );
}
