import { LearnLibrarySection } from "@/app/components/shared/learn/LearnLibrarySection";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { KnowledgeBaseExplorer } from "./components/KnowledgeBaseExplorer";
import { SupportSection } from "./components/SupportSection";

export const generateMetadata = pageMetadata({ namespace: "learn.knowledgeBase.meta", path: ROUTES.learn.knowledgeBase });

export default function KnowledgeBasePage() {
  return (
    <>
      <KnowledgeBaseExplorer />
      <LearnLibrarySection current={ROUTES.learn.knowledgeBase} />
      <SupportSection />
    </>
  );
}
