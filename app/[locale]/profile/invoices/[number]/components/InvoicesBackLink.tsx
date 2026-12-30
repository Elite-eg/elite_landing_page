import { useTranslations } from "next-intl";
import { FiArrowLeft } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { ROUTES } from "@/lib/routes";

export function InvoicesBackLink() {
  const t = useTranslations("profile.invoice");

  return (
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
}
