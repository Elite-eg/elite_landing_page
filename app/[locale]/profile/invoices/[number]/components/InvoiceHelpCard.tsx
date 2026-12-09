import { useTranslations } from "next-intl";
import { FaWhatsapp } from "react-icons/fa6";
import { Button } from "@/app/components/shared/Button";
import { SideCard } from "@/app/components/shared/SideCard";
import { whatsappUrl } from "@/lib/constants";

export interface InvoiceHelpCardProps {
  invoiceNumber: string;
}

/** A question about the invoice opens WhatsApp with its number already in the message. */
export function InvoiceHelpCard({ invoiceNumber }: InvoiceHelpCardProps) {
  const t = useTranslations("profile.invoice.help");

  return (
    <SideCard title={t("title")}>
      <p className="text-caption text-content">{t("text")}</p>
      <Button
        href={whatsappUrl(t("message", { number: invoiceNumber }))}
        external
        variant="outline"
        icon={<FaWhatsapp />}
        iconPosition="start"
        fullWidth
        className="mt-4"
      >
        {t("action")}
      </Button>
    </SideCard>
  );
}
