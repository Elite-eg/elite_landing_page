import { CaseStudyPage } from "@/app/components/shared/case-study/CaseStudyPage";
import { caseStudyMetadata } from "@/app/components/shared/case-study/caseStudyMetadata";

export const generateMetadata = caseStudyMetadata("arfa");

export default function ArfaPage() {
  return <CaseStudyPage projectKey="arfa" />;
}
