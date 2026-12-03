import { useTranslations } from "next-intl";
import { PageHero } from "@/app/components/shared/PageHero";
import { hardBreak } from "@/app/components/shared/richText";

export function CommunityHero() {
  const t = useTranslations("community.hero");

  return (
    <PageHero
      eyebrow={t("eyebrow")}
      title={t.rich("title", { br: hardBreak })}
      subtitle={t("subtitle")}
      className="bg-surface-alt pb-20 pt-20 sm:pb-24 sm:pt-[6.875rem]"
      contentClassName="gap-3.5"
      subtitleClassName="max-w-prose"
    />
  );
}
