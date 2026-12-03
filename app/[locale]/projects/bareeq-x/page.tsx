import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { BareeqCta } from "./components/BareeqCta";
import { BareeqHero } from "./components/BareeqHero";
import { ChallengeSection } from "./components/ChallengeSection";
import { ResultSection } from "./components/ResultSection";
import { SolutionSection } from "./components/SolutionSection";

export const generateMetadata = pageMetadata({ namespace: "caseStudies.bareeqX.meta", path: ROUTES.projects.bareeq, type: "article" });

export default function BareeqXPage() {
  return (
    <>
      <BareeqHero />
      <ChallengeSection />
      <SolutionSection />
      <ResultSection />
      <BareeqCta />
    </>
  );
}
