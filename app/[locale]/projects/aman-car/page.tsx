import { CaseStudyPage } from "@/app/components/shared/case-study/CaseStudyPage";
import { caseStudyMetadata } from "@/app/components/shared/case-study/caseStudyMetadata";

export const generateMetadata = caseStudyMetadata("amanCar");

export default function AmanCarPage() {
  return <CaseStudyPage projectKey="amanCar" />;
}
