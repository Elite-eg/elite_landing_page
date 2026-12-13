import { pageMetadata } from "@/lib/metadata";
import { PROJECTS, type CaseStudyKey } from "@/lib/projects";

/** `generateMetadata` of a project page, from `caseStudies.<key>.meta`. */
export const caseStudyMetadata = (projectKey: CaseStudyKey) =>
  pageMetadata({ namespace: `caseStudies.${projectKey}.meta`, path: PROJECTS[projectKey].href, type: "article" });
