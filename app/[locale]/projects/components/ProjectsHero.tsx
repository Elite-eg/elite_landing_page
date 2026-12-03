import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { PageHero } from "@/app/components/shared/PageHero";

interface ProjectsHeroProps {
  filter: ReactNode;
}

/** Figma v4 "Work". */
export function ProjectsHero({ filter }: ProjectsHeroProps) {
  const t = useTranslations("projects.hero");

  return (
    <PageHero
      eyebrow={t("eyebrow")}
      title={t("title")}
      subtitle={t("subtitle")}
      className="bg-surface pb-10 pt-16 sm:pb-12 sm:pt-24"
      contentClassName="gap-5"
      subtitleClassName="max-w-[35rem]"
    >
      {filter}
    </PageHero>
  );
}
