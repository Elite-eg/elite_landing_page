import type { CaseStudyKey } from "@/lib/projects";
import { CaseStudyCta } from "./CaseStudyCta";
import { CaseStudyHero } from "./CaseStudyHero";
import { ChallengeSection } from "./ChallengeSection";
import { ResultSection } from "./ResultSection";
import { SolutionSection } from "./SolutionSection";

export interface CaseStudyPageProps {
  projectKey: CaseStudyKey;
}

/** A project's page, all from `PROJECTS[projectKey]` (lib/projects.ts) and `caseStudies.<projectKey>` copy. */
export function CaseStudyPage({ projectKey }: CaseStudyPageProps) {
  return (
    <>
      <CaseStudyHero projectKey={projectKey} />
      <ChallengeSection projectKey={projectKey} />
      <SolutionSection projectKey={projectKey} />
      <ResultSection projectKey={projectKey} />
      <CaseStudyCta projectKey={projectKey} />
    </>
  );
}
