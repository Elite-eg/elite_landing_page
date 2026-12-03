import { DiagnosticSessionCta } from "@/app/components/shared/cta/DiagnosticSessionCta";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { ProjectsShowcase } from "./components/ProjectsShowcase";

export const generateMetadata = pageMetadata({ namespace: "projects.meta", path: ROUTES.projects.all });

export default function ProjectsPage() {
  return (
    <>
      <ProjectsShowcase />
      <DiagnosticSessionCta />
    </>
  );
}
