import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { FiRefreshCw } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import type { SubDomain } from "@/lib/account";
import { whatsappUrl } from "@/lib/constants";
import { invoicePath } from "@/lib/invoices";
import { ROUTES } from "@/lib/routes";
import { OpenSystemButton } from "./OpenSystemButton";

export interface SubDomainActionsProps {
  subDomain: SubDomain;
  /** Card title id: every card repeats these buttons, so each names its system to screen readers. */
  titleId: string;
}

/**
 * The invoice to pay, then the way in ("Open system", waiting while the system is set up). A system that can't open
 * offers what helps instead: starting its setup again, or our WhatsApp.
 */
export function SubDomainActions({ subDomain, titleId }: SubDomainActionsProps) {
  const t = useTranslations("profile.subDomain");
  const { name, status, canOpen, canRetrySetup, unpaidInvoiceNumber } = subDomain;

  return (
    <div className="grid auto-cols-fr grid-flow-col gap-2.5">
      {unpaidInvoiceNumber && (
        <Button href={invoicePath(unpaidInvoiceNumber)} variant="outline" aria-describedby={titleId}>
          {t("viewInvoice")}
        </Button>
      )}
      {canOpen || status === "provisioning" ? (
        <OpenSystemButton subDomain={subDomain} titleId={titleId} />
      ) : canRetrySetup ? (
        <Button href={ROUTES.register} variant="primary" icon={<FiRefreshCw />} aria-describedby={titleId}>
          {t("retrySetup")}
        </Button>
      ) : (
        <Button
          href={whatsappUrl(t("contactMessage", { name }))}
          external
          variant="outline"
          icon={<FaWhatsapp />}
          iconPosition="start"
          aria-describedby={titleId}
        >
          {t("contact")}
        </Button>
      )}
    </div>
  );
}
