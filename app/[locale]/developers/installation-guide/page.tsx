import { GuideLanding } from "@/app/components/shared/guide/GuideLanding";
import { guideMetadata } from "@/app/components/shared/guide/guideMetadata";

export const generateMetadata = guideMetadata("installation");

export default function InstallationGuidePage() {
  return <GuideLanding guide="installation" />;
}
