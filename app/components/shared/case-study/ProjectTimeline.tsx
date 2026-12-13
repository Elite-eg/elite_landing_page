import { useTranslations } from "next-intl";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import { COMPANY_INFO } from "@/lib/constants";
import { useAppLocale } from "@/lib/locale";
import type { CaseStudy, CaseStudyKey } from "@/lib/projects";
import type { CaseStudyTheme } from "./caseStudyThemes";
import { TimelineItem } from "./TimelineItem";

export interface ProjectTimelineProps {
  projectKey: CaseStudyKey;
  milestones: NonNullable<CaseStudy["timeline"]>;
  theme: CaseStudyTheme;
}

export function ProjectTimeline({ projectKey, milestones, theme }: ProjectTimelineProps) {
  const t = useTranslations(`caseStudies.${projectKey}.result.timeline`);
  const brand = COMPANY_INFO.brandName[useAppLocale()];

  return (
    <RevealGroup>
      <ol>
        {milestones.map(({ key, status }, index) => (
          <TimelineItem
            key={key}
            status={status}
            isLast={index === milestones.length - 1}
            date={t(`${key}.date`)}
            title={t(`${key}.title`)}
            text={t(`${key}.text`, { brand })}
            theme={theme}
          />
        ))}
      </ol>
    </RevealGroup>
  );
}
