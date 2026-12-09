import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { FiArrowLeft } from "react-icons/fi";
import { AccountPageHeader } from "@/app/components/shared/account/AccountPageHeader";
import { InvoiceStatusBadge } from "@/app/components/shared/account/InvoiceStatusBadge";
import { Button } from "@/app/components/shared/Button";
import type { Invoice } from "@/lib/account";
import { whatsappUrl } from "@/lib/constants";
import { formatDateTime, formatMoney } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { ROUTES } from "@/lib/routes";
import { PrintInvoiceButton } from "./PrintInvoiceButton";

export interface InvoicePageHeaderProps {
  invoice: Invoice;
}

/**
 * Back to the list, the invoice number with its status, and what can be done with it. Not printed: the document's
 * letterhead repeats the number and status.
 */
export function InvoicePageHeader({ invoice }: InvoicePageHeaderProps) {
  const t = useTranslations("profile.invoice");
  const locale = useAppLocale();
  const { number, status, issuedAt, balanceDue, totals } = invoice;
  const canPay = status === "pending" || status === "overdue";

  const backLink = (
    <Button
      href={ROUTES.account.invoices}
      variant="ghost"
      size="sm"
      icon={<FiArrowLeft />}
      iconPosition="start"
      flipIconInRtl
      className="-ms-4 self-start"
    >
      {t("back")}
    </Button>
  );

  return (
    <div className="print:hidden">
      <AccountPageHeader
        lead={backLink}
        title={t("title", { number })}
        titleAside={<InvoiceStatusBadge status={status} />}
        subtitle={t("issuedOn", { date: formatDateTime(issuedAt, locale) })}
      >
        {canPay && (
          // TODO(api): the invoice's payment link (gateway); until then a WhatsApp message naming the invoice.
          <Button
            href={whatsappUrl(t("payMessage", { number, amount: formatMoney(balanceDue, totals.currency, locale) }))}
            external
            variant="secondary"
            icon={<FaWhatsapp />}
            iconPosition="start"
          >
            {t("pay")}
          </Button>
        )}
        <PrintInvoiceButton label={t("print")} />
      </AccountPageHeader>
    </div>
  );
}
