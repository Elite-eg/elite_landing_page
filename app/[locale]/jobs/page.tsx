import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { HowWeWorkSection } from "./components/HowWeWorkSection";
import { JobsHero } from "./components/JobsHero";
import { OpenPositionsSection } from "./components/OpenPositionsSection";

export const generateMetadata = pageMetadata({ namespace: "jobs.meta", path: ROUTES.jobs });

export default function JobsPage() {
  return (
    <>
      <JobsHero />
      <HowWeWorkSection />
      <OpenPositionsSection />
    </>
  );
}
