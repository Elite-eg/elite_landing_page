import { useTranslations } from "next-intl";
import { CARD_HOVER_CLASSES } from "@/app/components/shared/cardStyles";
import { COMPANY_INFO } from "@/lib/constants";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { ProjectCover } from "./ProjectCover";
import { ProjectFeatureList } from "./ProjectFeatureList";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectTags } from "./ProjectTags";
import { ProjectTechList } from "./ProjectTechList";
import { useAppLocale } from "@/lib/locale";

export interface ProjectCardProps {
  project: Project;
  /** Loads the cover photo eagerly (the first card is above the fold). */
  priority?: boolean;
}

/** Figma "Case". */
export function ProjectCard({ project: { key, href, cover, images, links }, priority }: ProjectCardProps) {
  const t = useTranslations(`projects.list.${key}`);
  const brand = COMPANY_INFO.brandName[useAppLocale()];
  const titleId = `project-${key}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "grid overflow-hidden rounded-3xl border border-edge bg-surface hover:border-primary/20 lg:grid-cols-12",
        CARD_HOVER_CLASSES
      )}
    >
      <ProjectCover
        cover={cover}
        photo={images.photo}
        projectKey={key}
        priority={priority}
        className="lg:order-last lg:col-span-5"
      />

      <div className="flex flex-col items-start gap-4 p-6 sm:p-8 lg:col-span-7 lg:p-11">
        <ProjectTags tags={t.raw("tags") as string[]} />
        <h2 id={titleId} className="text-2xl font-bold text-body sm:text-3xl">
          {t("name")}
        </h2>
        <p className="font-heading font-medium text-primary">{t("tagline")}</p>
        <p className="max-w-prose text-content">{t("description", { brand })}</p>
        <ProjectFeatureList features={t.raw("features") as string[]} />
        <ProjectTechList tech={t.raw("tech") as string[]} />
        <p className="text-caption text-content">{t("meta", { brand })}</p>
        <ProjectLinks detailsHref={href} links={links} siteName={t("wordmark")} describedBy={titleId} />
      </div>
    </article>
  );
}
