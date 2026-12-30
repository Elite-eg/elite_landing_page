import { useTranslations } from "next-intl";
import { formatExactMoney, formatNumber } from "@/lib/format";
import type { InvoiceLine } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";

export interface InvoiceLinesProps {
  lines: readonly InvoiceLine[];
  currency: string;
}

/** The billed items. Phones drop the quantity and unit price columns and show them under the description. */
export function InvoiceLines({ lines, currency }: InvoiceLinesProps) {
  const t = useTranslations("profile.invoice.lines");
  const locale = useAppLocale();
  const money = (amount: number) => formatExactMoney(amount, currency, locale);

  return (
    <table className="w-full text-caption">
      <caption className="sr-only">{t("caption")}</caption>
      <thead>
        <tr className="border-b border-edge text-xs text-content">
          <th scope="col" className="py-3 pe-4 text-start font-medium">
            {t("description")}
          </th>
          <th scope="col" className="hidden px-4 py-3 text-end font-medium sm:table-cell">
            {t("quantity")}
          </th>
          <th scope="col" className="hidden px-4 py-3 text-end font-medium sm:table-cell">
            {t("unitPrice")}
          </th>
          <th scope="col" className="py-3 ps-4 text-end font-medium">
            {t("amount")}
          </th>
        </tr>
      </thead>
      <tbody>
        {lines.map((line, index) => (
          <tr key={index} className="border-b border-edge/60 align-top">
            <td className="py-4 pe-4 text-body">
              <span className="font-medium">{line.description[locale]}</span>
              <span className="mt-0.5 block text-xs text-content sm:hidden">
                {t("quantityValue", { quantity: formatNumber(line.quantity, locale), price: money(line.unitPrice) })}
              </span>
            </td>
            <td className="hidden px-4 py-4 text-end text-content sm:table-cell">{formatNumber(line.quantity, locale)}</td>
            <td className="hidden whitespace-nowrap px-4 py-4 text-end text-content sm:table-cell">{money(line.unitPrice)}</td>
            <td className="whitespace-nowrap py-4 ps-4 text-end font-semibold text-body">{money(line.amount)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
