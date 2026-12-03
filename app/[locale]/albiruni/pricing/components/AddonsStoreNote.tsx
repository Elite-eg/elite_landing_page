import { useTranslations } from "next-intl";
import { Button } from "@/app/components/shared/Button";
import { COMPANY_INFO } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";
import { useAppLocale } from "@/lib/locale";

/** Figma "Add-ons link". */
export function AddonsStoreNote() {
  const t = useTranslations("albiruniPricing.apps.store");
  const locale = useAppLocale();

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-surface-warm px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h3 className="text-lg font-semibold leading-relaxed text-body">{t("title")}</h3>
        <p className="mt-1 text-caption text-ink-700">{t("text", { brand: COMPANY_INFO.brandName[locale] })}</p>
      </div>
      <Button href={ROUTES.albiruni.addons} className="shrink-0 self-start sm:self-auto">
        {t("action")}
      </Button>
    </div>
  );
}
