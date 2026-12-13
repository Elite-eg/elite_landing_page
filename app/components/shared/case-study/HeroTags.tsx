import { useTranslations } from "next-intl";
import { Badge } from "@/app/components/shared/Badge";
import type { CaseStudyKey } from "@/lib/projects";
import { LiveDot } from "./LiveDot";

export interface HeroTagsProps {
  projectKey: CaseStudyKey;
  tags: readonly string[];
}

export function HeroTags({ projectKey, tags }: HeroTagsProps) {
  const t = useTranslations("caseStudies");

  return (
    <ul aria-label={t("hero.tagsLabel")} className="flex flex-wrap gap-2">
      {tags.map((key) => (
        <li key={key}>
          <Badge
            variant="glass"
            icon={key === "live" ? <LiveDot /> : undefined}
            className="rounded-full border-transparent bg-white/[0.12] font-medium"
          >
            {t(`${projectKey}.hero.tags.${key}`)}
          </Badge>
        </li>
      ))}
    </ul>
  );
}
