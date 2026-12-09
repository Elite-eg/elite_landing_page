import { useTranslations } from "next-intl";
import { AddonDetailList } from "@/app/components/shared/addons/AddonDetailList";
import type { Invoice } from "@/lib/account";
import { formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { cn } from "@/lib/utils";

export interface InvoiceTotalsProps {
  invoice: Pick<Invoice, "status" | "totals" | "balanceDue">;
}

/** Subtotal, VAT and total, then what is settled: still due (warm), paid (green) or refunded. */
export function InvoiceTotals({ invoice: { status, totals, balanceDue } }: InvoiceTotalsProps) {
  const t = useTranslations("profile.invoice.totals");
  const locale = useAppLocale();
  const money = (amount: number) => formatMoney(amount, totals.currency, locale);

  const settlement =
    balanceDue > 0
      ? { label: t("balance"), value: money(balanceDue), box: "bg-warning/10" }
      : status === "refunded"
        ? { label: t("refunded"), value: money(totals.total), box: "bg-surface-muted" }
        : { label: t("paid"), value: money(totals.total), box: "bg-success/10" };

  return (
    <div className="ms-auto flex w-full max-w-sm flex-col gap-4 pt-6">
      <AddonDetailList
        items={[
          { label: t("subtotal"), value: money(totals.price) },
          { label: t("vat", { rate: Math.round(totals.vatRate * 100) }), value: money(totals.vat) },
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
