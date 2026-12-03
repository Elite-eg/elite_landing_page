import { JoinTeamCta } from "@/app/components/shared/cta/JoinTeamCta";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { AboutHero } from "./components/AboutHero";
import { AlbiruniSection } from "./components/AlbiruniSection";
import { StatementsSection } from "./components/StatementsSection";
import { ValuesSection } from "./components/ValuesSection";

export const generateMetadata = pageMetadata({ namespace: "about.meta", path: ROUTES.about });

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <StatementsSection />
      <AlbiruniSection />
      <ValuesSection />
      <JoinTeamCta />
    </>
  );
}
