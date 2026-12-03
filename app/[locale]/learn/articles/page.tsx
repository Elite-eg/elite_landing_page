import { LearnLibrarySection } from "@/app/components/shared/learn/LearnLibrarySection";
import { NewsletterSection } from "@/app/components/shared/NewsletterSection";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/metadata";
import { ArticleShowcase } from "./components/ArticleShowcase";

export const generateMetadata = pageMetadata({ namespace: "learn.articles.meta", path: ROUTES.learn.articles });

export default function ArticlesPage() {
  return (
    <>
      <ArticleShowcase />
      <LearnLibrarySection current={ROUTES.learn.articles} />
      <NewsletterSection />
    </>
  );
}
