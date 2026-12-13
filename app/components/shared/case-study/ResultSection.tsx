import { useTranslations } from "next-intl";
import { Reveal } from "@/app/components/shared/Reveal";
import { caseStudyProject, type CaseStudyKey } from "@/lib/projects";
import { CaseStudySection } from "./CaseStudySection";
import { caseStudyTheme } from "./caseStudyThemes";
import { ProjectLinkList } from "./ProjectLinkList";
import { ProjectTimeline } from "./ProjectTimeline";
import { SitePreview } from "./SitePreview";

export interface ResultSectionProps {
  projectKey: CaseStudyKey;
}

/**
 * Timeline, public links and the live site across the container, each only when the project has it. No bottom
 * padding: the CTA banner below brings its own top spacing.
 */
export function ResultSection({ projectKey }: ResultSectionProps) {
  const t = useTranslations("caseStudies");
  const { caseStudy, links, preview } = caseStudyProject(projectKey);
  const theme = caseStudyTheme(projectKey);
  const name = t(`${projectKey}.hero.name`);

  return (
    <CaseStudySection
      eyebrow={t("sections.result")}
      title={t(`${projectKey}.result.title`)}
      className="pb-0 sm:pb-0"
      wide={preview && <SitePreview preview={preview} name={name} theme={theme} />}
    >
      {caseStudy.timeline && (
        <ProjectTimeline projectKey={projectKey} milestones={caseStudy.timeline} theme={theme} />
      )}
      {links.length > 0 && (
        <Reveal className="mt-6 first:mt-0">
          <ProjectLinkList label={t("result.linksLabel")} links={links} siteName={name} />
        </Reveal>
      )}
    </CaseStudySection>
  );
}
