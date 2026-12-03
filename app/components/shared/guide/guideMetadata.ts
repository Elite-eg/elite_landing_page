import { pageMetadata } from "@/lib/metadata";
import { GUIDES, type GuideKey } from "./guidesData";

/** `generateMetadata` of a guide landing page, from `guides.<key>.meta`. */
export const guideMetadata = (guide: GuideKey) =>
  pageMetadata({ namespace: `guides.${guide}.meta`, path: GUIDES[guide].route });
