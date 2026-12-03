import { useTranslations } from "next-intl";
import { CountrySwitcher } from "@/app/components/shared/country/CountrySwitcher";
import { PageHero } from "@/app/components/shared/PageHero";
import { BillingToggle } from "./BillingToggle";
import { hardBreak } from "@/app/components/shared/richText";

/** Figma v4 "Pricing" hero. */
export function PricingHero() {
  const t = useTranslations("albiruniPricing.hero");

  return (
    <PageHero
      align="center"
      eyebrow={t("eyebrow")}
      title={t.rich("title", { br: hardBreak })}
      subtitle={t("subtitle")}
      className="bg-surface-alt pb-10 pt-16 sm:pt-24"
      contentClassName="gap-6"
      subtitleClassName="max-w-[38.75rem]"
      actionsClassName="flex flex-wrap items-center justify-center gap-4"
    >
      <BillingToggle />
      <CountrySwitcher variant="field" />
    </PageHero>
  );
}
