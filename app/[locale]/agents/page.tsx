import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { AgencyFormSection } from "./components/AgencyFormSection";
import { AgentsHero } from "./components/AgentsHero";
import { OurAgentSection } from "./components/OurAgentSection";
import { TileGridSection } from "@/app/components/shared/tiles/TileGridSection";
import { AGENCY_BENEFITS, AGENCY_STEPS } from "./data/agentsData";

export const generateMetadata = pageMetadata({ namespace: "agents.meta", path: ROUTES.agents });

export default function AgentsPage() {
  return (
    <>
      <AgentsHero />
      <OurAgentSection />
      <TileGridSection namespace="agents.benefits" keys={AGENCY_BENEFITS} band="muted" />
      <TileGridSection namespace="agents.steps" keys={AGENCY_STEPS} tileTone="outlined" numbered />
      <AgencyFormSection />
    </>
  );
}
