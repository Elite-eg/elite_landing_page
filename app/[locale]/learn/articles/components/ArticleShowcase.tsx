"use client";

import { LearnShowcase } from "@/app/components/shared/learn/LearnShowcase";
import { SAMPLE_ARTICLES } from "@/app/components/shared/learn/learnData";
import { ArticleCard } from "./ArticleCard";

export function ArticleShowcase() {
  return (
    <LearnShowcase
      namespace="learn.articles"
      items={SAMPLE_ARTICLES}
      renderItem={(article) => <ArticleCard article={article} />}
      gridClassName="md:grid-cols-2 lg:grid-cols-3"
    />
  );
}
