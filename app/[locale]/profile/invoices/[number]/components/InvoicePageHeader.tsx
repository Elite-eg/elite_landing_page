import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { AccountPageHeader } from "@/app/components/shared/account/AccountPageHeader";
import { InvoiceStatusBadge } from "@/app/components/shared/account/InvoiceStatusBadge";
import { Button } from "@/app/components/shared/Button";
import { whatsappUrl } from "@/lib/constants";
import { formatDateTime, formatExactMoney } from "@/lib/format";
import type { Invoice } from "@/lib/invoices";
import { useAppLocale } from "@/lib/locale";
import { InvoiceHeading } from "./InvoiceHeading";
import { InvoicesBackLink } from "./InvoicesBackLink";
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
  const { number, status, issuedAt, currency, totals } = invoice;
  const canPay = status === "pending" || status === "overdue";

  return (
    <div className="print:hidden">
      <AccountPageHeader
        lead={<InvoicesBackLink />}
        title={<InvoiceHeading number={number} />}
        titleAside={<InvoiceStatusBadge status={status} />}
        subtitle={t("issuedOn", { date: formatDateTime(issuedAt, locale) })}
      >
        {canPay && (
          // TODO(api): the invoice's payment link (gateway); until then a WhatsApp message naming the invoice.
          <Button
            href={whatsappUrl(t("payMessage", { number, amount: formatExactMoney(totals.balance, currency, locale) }))}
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
