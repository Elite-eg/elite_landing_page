import { CaseStudyPage } from "@/app/components/shared/case-study/CaseStudyPage";
import { caseStudyMetadata } from "@/app/components/shared/case-study/caseStudyMetadata";

export const generateMetadata = caseStudyMetadata("bareeq");

export default function BareeqXPage() {
  return <CaseStudyPage projectKey="bareeq" />;
}
