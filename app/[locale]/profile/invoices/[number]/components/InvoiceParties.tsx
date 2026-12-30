import { useTranslations } from "next-intl";
import { DateTimeText } from "@/app/components/shared/account/DateTimeText";
import { AddonDetailList, type AddonDetailItem } from "@/app/components/shared/addons/AddonDetailList";
import { formatDateTime } from "@/lib/format";
import type { Invoice } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";

export interface InvoicePartiesProps {
  invoice: Pick<Invoice, "billTo" | "issuedAt" | "dueAt" | "period" | "system">;
}

/** Who is billed (start side) and the invoice's dates and system (end side). */
export function InvoiceParties({ invoice: { billTo, issuedAt, dueAt, period, system } }: InvoicePartiesProps) {
  const t = useTranslations("profile.invoice.document");
  const locale = useAppLocale();
  const { companyName, address, commercialRegister, taxId } = billTo;

  const details: AddonDetailItem[] = [
    { label: t("issued"), value: <DateTimeText value={issuedAt} /> },
    { label: t("due"), value: <DateTimeText value={dueAt} part="date" /> },
    {
      label: t("period"),
      value: t("periodValue", {
        from: formatDateTime(period.from, locale, "date"),
        to: formatDateTime(period.to, locale, "date"),
      }),
    },
  ];
  if (system) {
    details.push({
      label: t("system"),
      value: (
        <>
          {system.name}
          {system.domain && (
            <span dir="ltr" className="block text-xs font-normal text-content rtl:text-start">
              {system.domain}
            </span>
          )}
        </>
      ),
    });
  }

  return (
    <div className="grid grid-cols-1 gap-7 border-b border-edge py-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
      <div className="flex flex-col gap-1.5">
        <h3 className="text-xs font-medium text-content">{t("billTo")}</h3>
        <p className="font-semibold text-body">{companyName}</p>
        {address && <p className="text-caption text-content">{address}</p>}
        <div className="text-caption text-content">
          {commercialRegister && <p>{t("commercialRegister", { number: commercialRegister })}</p>}
          {taxId && <p>{t("taxId", { number: taxId })}</p>}
        </div>
      </div>
      <AddonDetailList className="gap-2.5" items={details} />
    </div>
  );
}
