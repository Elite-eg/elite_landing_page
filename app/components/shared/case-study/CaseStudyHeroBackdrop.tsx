import Image from "next/image";
import { cn } from "@/lib/utils";
import type { CaseStudyTheme } from "./caseStudyThemes";

export interface CaseStudyHeroBackdropProps {
  photo?: string;
  theme: CaseStudyTheme;
}

/** Without a photo the tone gradient and the dot grid carry the band on their own. */
export function CaseStudyHeroBackdrop({ photo, theme }: CaseStudyHeroBackdropProps) {
  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      {photo && <Image src={photo} alt="" fill priority sizes="100vw" className="object-cover" />}
      <div className={cn("absolute inset-0 bg-gradient-to-br", theme.heroOverlay)} />
      {/* Fades the photo's sides, where a wide banner keeps its own slogan and logo. */}
      <div className={cn("absolute inset-0 bg-gradient-to-r via-transparent", theme.heroEdges)} />
      <div className="absolute inset-0 bg-dot-grid-light opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
    </div>
  );
}
