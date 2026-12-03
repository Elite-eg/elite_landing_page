import { DiagnosticSessionCta } from "@/app/components/shared/cta/DiagnosticSessionCta";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { CapabilitiesSection } from "./components/CapabilitiesSection";
import { ExperiencesSection } from "./components/ExperiencesSection";
import { PlatformHero } from "./components/PlatformHero";

export const generateMetadata = pageMetadata({ namespace: "albiruni.meta", path: ROUTES.albiruni.platform });

export default function AlbiruniPage() {
  return (
    <>
      <PlatformHero />
      <ExperiencesSection />
      <CapabilitiesSection />
      <DiagnosticSessionCta />
    </>
  );
}
