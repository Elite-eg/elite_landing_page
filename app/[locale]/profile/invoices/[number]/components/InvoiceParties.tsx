import { useTranslations } from "next-intl";
import { DateTimeText } from "@/app/components/shared/account/DateTimeText";
import { AddonDetailList } from "@/app/components/shared/addons/AddonDetailList";
import type { Invoice } from "@/lib/account";
import { formatLongDate } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export interface InvoicePartiesProps {
  invoice: Pick<Invoice, "billTo" | "issuedAt" | "dueOn" | "period" | "subDomain">;
}

/** Who is billed (start side) and the invoice's dates and system (end side). */
export function InvoiceParties({ invoice: { billTo, issuedAt, dueOn, period, subDomain } }: InvoicePartiesProps) {
  const t = useTranslations("profile.invoice.document");
  const locale = useAppLocale();

  return (
    <div className="grid grid-cols-1 gap-7 border-b border-edge py-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
      <div className="flex flex-col gap-1.5">
        <h3 className="text-xs font-medium text-content">{t("billTo")}</h3>
        <p className="font-semibold text-body">{billTo.legalName}</p>
        <p className="text-caption text-content">{billTo.address}</p>
        <p className="text-caption text-content">
          {t("commercialRegister", { number: billTo.commercialRegister })}
          <br />
          {t("taxId", { number: billTo.taxId })}
        </p>
      </div>
      <AddonDetailList
        className="gap-2.5"
        items={[
          { label: t("issued"), value: <DateTimeText value={issuedAt} /> },
          { label: t("due"), value: <time dateTime={dueOn}>{formatLongDate(dueOn, locale)}</time> },
          {
            label: t("period"),
            value: t("periodValue", { from: formatLongDate(period.from, locale), to: formatLongDate(period.to, locale) }),
          },
          {
            label: t("system"),
            value: (
              <>
                {subDomain.name}
                <span dir="ltr" className="block text-xs font-normal text-content rtl:text-start">
                  {subDomain.host}
                </span>
              </>
            ),
          },
        ]}
      />
    </div>
  );
}
