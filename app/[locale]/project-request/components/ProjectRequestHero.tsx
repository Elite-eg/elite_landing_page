import { useTranslations } from "next-intl";
import { PageHero } from "@/app/components/shared/PageHero";
import { hardBreak } from "@/app/components/shared/richText";

/** Figma v4 "Project request" hero. */
export function ProjectRequestHero() {
  const t = useTranslations("projectRequest.hero");

  return (
    <PageHero
      align="center"
      eyebrow={t("eyebrow")}
      title={t.rich("title", { br: hardBreak })}
      subtitle={t("subtitle")}
      className="bg-surface-alt pb-10 pt-12 sm:pt-[4.375rem]"
      contentClassName="gap-4"
      subtitleClassName="max-w-[38.75rem]"
    />
  );
}
