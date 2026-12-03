"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Container } from "../Container";
import { LearnCardGrid } from "./LearnCardGrid";
import { LearnHero } from "./LearnHero";
import type { LearnTopic } from "./learnData";
import { TopicFilter } from "./TopicFilter";
import { useTopicFilter } from "./useTopicFilter";

interface LearnShowcaseProps<T> {
  /** Messages with `hero.{eyebrow,title,subtitle}`, `filterLabel`, `listLabel` and `resultsCount`. */
  namespace: string;
  items: readonly T[];
  renderItem: (item: T) => ReactNode;
  /** Grid columns of the cards. */
  gridClassName: string;
}

/** A library hub: hero with the topic filter, then the grid of items it filters (videos, articles). */
export function LearnShowcase<T extends { key: string; topic: LearnTopic }>({
  namespace,
  items,
  renderItem,
  gridClassName,
}: LearnShowcaseProps<T>) {
  const t = useTranslations(namespace);
  const filter = useTopicFilter(items);

  return (
    <>
      <LearnHero eyebrow={t("hero.eyebrow")} title={t("hero.title")} subtitle={t("hero.subtitle")}>
        <TopicFilter options={filter.options} value={filter.value} onChange={filter.setValue} label={t("filterLabel")} />
      </LearnHero>

      <section aria-label={t("listLabel")} className="pb-20 pt-4 sm:pb-24">
        <Container>
          {/* Screen readers hear the new count after a filter change. */}
          <p className="sr-only" aria-live="polite">
            {t("resultsCount", { count: filter.items.length })}
          </p>

          <LearnCardGrid
            items={filter.items}
            filterKey={filter.value}
            getKey={(item) => item.key}
            renderItem={renderItem}
            className={gridClassName}
          />
        </Container>
      </section>
    </>
  );
}
