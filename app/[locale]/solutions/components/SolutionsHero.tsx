import { useTranslations } from "next-intl";
import { PageHero } from "@/app/components/shared/PageHero";
import { SectorTabs } from "./SectorTabs";
import { hardBreak } from "@/app/components/shared/richText";

export function SolutionsHero() {
  const t = useTranslations("solutions.hero");

  return (
    <PageHero
      tone="dark"
      eyebrow={t("eyebrow")}
      title={t.rich("title", { br: hardBreak })}
      subtitle={t("subtitle")}
      className="bg-gradient-to-tr from-primary-deep from-15% to-primary to-85% pb-14 pt-16 sm:pb-[3.75rem] sm:pt-[6.25rem]"
      contentClassName="gap-5"
      subtitleClassName="max-w-[38.75rem]"
      actionsClassName="mt-4"
    >
      <SectorTabs />
    </PageHero>
  );
}
