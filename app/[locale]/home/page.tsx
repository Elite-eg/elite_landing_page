import { DiagnosticSessionCta } from "@/app/components/shared/cta/DiagnosticSessionCta";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { AppsSection } from "./components/AppsSection";
import { HomeHero } from "./components/HomeHero";
import { NextStepsSection } from "./components/NextStepsSection";
import { PainsSection } from "./components/PainsSection";
import { PricingTeaserSection } from "./components/PricingTeaserSection";
import { ProcessSection } from "./components/ProcessSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { SectorsSection } from "./components/SectorsSection";
import { ServicesSection } from "./components/ServicesSection";
import { StatsStrip } from "./components/StatsStrip";
import { TeamSection } from "./components/TeamSection";

export const generateMetadata = pageMetadata({ namespace: "home.meta", path: ROUTES.home });

/** Figma v4 "Home · الرئيسية". Its hidden Maher and testimonials sections are not built. */
export default function HomePage() {
  return (
    <>
      <HomeHero />
      <StatsStrip />
      <TeamSection />
      <ProjectsSection />
      <PainsSection />
      <ServicesSection />
      <AppsSection />
      <NextStepsSection />
      <SectorsSection />
      <ProcessSection />
      <PricingTeaserSection />
      <DiagnosticSessionCta />
    </>
  );
}
