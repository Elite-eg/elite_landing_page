import { useTranslations } from "next-intl";
import { Reveal } from "@/app/components/shared/Reveal";
import type { CaseStudyKey } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { CaseStudySection } from "./CaseStudySection";
import { caseStudyTheme } from "./caseStudyThemes";

export interface ChallengeSectionProps {
  projectKey: CaseStudyKey;
}

export function ChallengeSection({ projectKey }: ChallengeSectionProps) {
  const t = useTranslations("caseStudies");
  const theme = caseStudyTheme(projectKey);

  return (
    <CaseStudySection eyebrow={t("sections.challenge")} title={t(`${projectKey}.challenge.title`)}>
      <Reveal>
        <p className="max-w-prose text-body-lg text-ink-700">
          {t.rich(`${projectKey}.challenge.text`, {
            highlight: (chunks) => (
              <mark className={cn("rounded-md px-1.5 font-medium box-decoration-clone", theme.mark)}>{chunks}</mark>
            ),
          })}
        </p>
      </Reveal>
    </CaseStudySection>
  );
}
