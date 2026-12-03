import { GuideLanding } from "@/app/components/shared/guide/GuideLanding";
import { guideMetadata } from "@/app/components/shared/guide/guideMetadata";

export const generateMetadata = guideMetadata("collections");

export default function CollectionsGuidePage() {
  return <GuideLanding guide="collections" />;
}
