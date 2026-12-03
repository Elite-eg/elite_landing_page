import { GuideLanding } from "@/app/components/shared/guide/GuideLanding";
import { guideMetadata } from "@/app/components/shared/guide/guideMetadata";

export const generateMetadata = guideMetadata("serviceApp");

export default function ServiceAppGuidePage() {
  return <GuideLanding guide="serviceApp" />;
}
