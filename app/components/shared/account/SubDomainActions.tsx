import { useTranslations } from "next-intl";
import { FiExternalLink } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { canOpenSubDomain, invoicePath, type SubDomain } from "@/lib/account";

export interface SubDomainActionsProps {
  subDomain: SubDomain;
  /** Card title id: every card repeats these buttons, so each names its system to screen readers. */
  titleId: string;
}

/**
 * "Open system" opens the sub-domain in a new tab (navy: the page repeats it per card). While the system is set up or
 * suspended it is a disabled button, not a link. A system waiting on an invoice also links to it.
 */
export function SubDomainActions({ subDomain, titleId }: SubDomainActionsProps) {
  const t = useTranslations("profile.subDomain");
  const openProps = { variant: "primary", icon: <FiExternalLink />, "aria-describedby": titleId } as const;

  return (
    <div className="grid auto-cols-fr grid-flow-col gap-2.5">
      {"invoiceNumber" in subDomain && (
        <Button href={invoicePath(subDomain.invoiceNumber)} variant="outline" aria-describedby={titleId}>
          {t("viewInvoice")}
        </Button>
      )}
      {canOpenSubDomain(subDomain) ? (
        <Button href={subDomain.url} external {...openProps}>
          {t("open")}
          <span className="sr-only"> {t("newTab")}</span>
        </Button>
      ) : (
        <Button disabled {...openProps}>
          {t("open")}
        </Button>
      )}
    </div>
  );
}
