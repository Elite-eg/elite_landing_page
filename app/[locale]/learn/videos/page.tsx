import { DiagnosticSessionCta } from "@/app/components/shared/cta/DiagnosticSessionCta";
import { LearnLibrarySection } from "@/app/components/shared/learn/LearnLibrarySection";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { VideoShowcase } from "./components/VideoShowcase";

export const generateMetadata = pageMetadata({ namespace: "learn.videos.meta", path: ROUTES.learn.videos });

export default function VideosPage() {
  return (
    <>
      <VideoShowcase />
      <LearnLibrarySection current={ROUTES.learn.videos} />
      <DiagnosticSessionCta />
    </>
  );
}
