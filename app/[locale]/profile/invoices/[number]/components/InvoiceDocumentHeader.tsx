import { useTranslations } from "next-intl";
import { InvoiceStatusBadge } from "@/app/components/shared/account/InvoiceStatusBadge";
import { Logo } from "@/app/components/shared/Logo";
import { COMPANY_INFO } from "@/lib/constants";
import type { Invoice } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";

export interface InvoiceDocumentHeaderProps {
  invoice: Pick<Invoice, "number" | "status">;
  /** Id of the document's title ("Tax invoice"). */
  titleId: string;
}

/** The letterhead: the issuer on the start side, "Tax invoice" + number + status on the end side. */
export function InvoiceDocumentHeader({ invoice: { number, status }, titleId }: InvoiceDocumentHeaderProps) {
  const t = useTranslations("profile.invoice.document");
  const locale = useAppLocale();

  return (
    <header className="flex flex-col gap-6 border-b border-edge pb-7 sm:flex-row sm:items-start sm:justify-between">
      <div className="flex flex-col gap-3">
        <Logo withWordMark className="self-start" />
        <div className="flex flex-col text-caption text-content">
          <span className="font-semibold text-body">{COMPANY_INFO.legalName[locale]}</span>
          <span>{COMPANY_INFO.addressShort[locale]}</span>
          <span>{t("commercialRegister", { number: COMPANY_INFO.commercialRegister })}</span>
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:items-end">
        <h2 id={titleId} className="text-caption font-medium text-secondary-dark">
          {t("label")}
        </h2>
        <p dir="ltr" className="font-heading text-h3 text-body rtl:text-end">
          {number}
        </p>
        <InvoiceStatusBadge status={status} className="self-start sm:self-end" />
      </div>
    </header>
  );
}
