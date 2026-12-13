import { CaseStudyPage } from "@/app/components/shared/case-study/CaseStudyPage";
import { caseStudyMetadata } from "@/app/components/shared/case-study/caseStudyMetadata";

export const generateMetadata = caseStudyMetadata("tursa");

export default function TursaPage() {
  return <CaseStudyPage projectKey="tursa" />;
}
