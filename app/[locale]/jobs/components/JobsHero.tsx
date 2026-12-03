import { useTranslations } from "next-intl";
import { PageHero } from "@/app/components/shared/PageHero";
import { OPEN_JOB_POSITIONS } from "../data/jobsData";

export function JobsHero() {
  const t = useTranslations("jobs");

  return (
    <PageHero
      tone="dark"
      align="center"
      eyebrow={t("badge", { count: OPEN_JOB_POSITIONS.length })}
      title={t("heroTitle")}
      subtitle={t("heroSubtitle")}
      className="bg-gradient-to-tr from-primary-deep from-15% to-primary to-85% pb-16 pt-20 sm:pb-[5.625rem] sm:pt-[6.25rem]"
      contentClassName="gap-5"
      titleClassName="max-w-3xl"
      subtitleClassName="max-w-[38.75rem]"
    />
  );
}
