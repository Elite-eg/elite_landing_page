import { useTranslations } from "next-intl";
import { Reveal } from "@/app/components/shared/Reveal";
import { RevealGroup } from "@/app/components/shared/RevealGroup";
import { caseStudyProject, type CaseStudyKey } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { CaseStudySection } from "./CaseStudySection";
import { caseStudyTheme } from "./caseStudyThemes";
import { FlowSteps } from "./FlowSteps";
import { InterfaceCard } from "./InterfaceCard";
import { TechList } from "./TechList";

export interface SolutionSectionProps {
  projectKey: CaseStudyKey;
}

export function SolutionSection({ projectKey }: SolutionSectionProps) {
  const t = useTranslations(`caseStudies.${projectKey}.solution`);
  const tShared = useTranslations("caseStudies");
  const { caseStudy } = caseStudyProject(projectKey);
  const theme = caseStudyTheme(projectKey);
  const { interfaces, flow, tech } = caseStudy;

  return (
    <CaseStudySection tone="alt" eyebrow={tShared("sections.solution")} title={t("title")}>
      {/* Four cards fill one row from xl; three or six sit three to a row. */}
      <RevealGroup
        className={cn("grid gap-4 sm:grid-cols-2", interfaces.length % 4 === 0 ? "xl:grid-cols-4" : "xl:grid-cols-3")}
      >
        {interfaces.map(({ key, icon }) => (
          <Reveal key={key} inGroup>
            <InterfaceCard
              icon={icon}
              title={t(`interfaces.${key}.title`)}
              text={t(`interfaces.${key}.text`)}
              theme={theme}
            />
          </Reveal>
        ))}
      </RevealGroup>

      {flow && (
        <FlowSteps
          title={t("flow.title")}
          steps={flow.map((key) => t(`flow.steps.${key}`))}
          theme={theme}
          className="mt-8"
        />
      )}

      <TechList
        title={tShared("solution.techTitle")}
        items={tech.map((key) => t(`tech.${key}`))}
        theme={theme}
        className="mt-8"
      />
    </CaseStudySection>
  );
}
