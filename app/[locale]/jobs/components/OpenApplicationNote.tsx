import { useTranslations } from "next-intl";
import { COMPANY_INFO, whatsappUrl } from "@/lib/constants";
import { WhatsAppApplyButton } from "./WhatsAppApplyButton";
import { useAppLocale } from "@/lib/locale";

export interface OpenApplicationNoteProps {
  /** When false the note doubles as the empty state. */
  hasOpenings: boolean;
}

export function OpenApplicationNote({ hasOpenings }: OpenApplicationNoteProps) {
  const t = useTranslations("jobs.openPositions.openApplication");
  const brand = COMPANY_INFO.brandName[useAppLocale()];

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-surface-alt px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
      <div className="space-y-1">
        <p className="font-heading font-semibold text-body">{hasOpenings ? t("title") : t("emptyTitle")}</p>
        <p className="text-caption text-content">{t("text")}</p>
      </div>
      <WhatsAppApplyButton href={whatsappUrl(t("whatsappMessage", { brand }))} className="shrink-0 self-start sm:self-center">
        {t("cta")}
      </WhatsAppApplyButton>
    </div>
  );
}
