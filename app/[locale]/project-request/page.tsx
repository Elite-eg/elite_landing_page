import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { ProjectRequestHero } from "./components/ProjectRequestHero";
import { ProjectRequestSection } from "./components/ProjectRequestSection";

export const generateMetadata = pageMetadata({ namespace: "projectRequest.meta", path: ROUTES.projectRequest });

export default function ProjectRequestPage() {
  return (
    <>
      <ProjectRequestHero />
      <ProjectRequestSection />
    </>
  );
}
