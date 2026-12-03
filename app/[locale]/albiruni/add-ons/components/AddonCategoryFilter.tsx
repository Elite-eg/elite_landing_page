"use client";

import { useTranslations } from "next-intl";
import { FilterPills } from "@/app/components/shared/FilterPills";
import type { AddonCategory } from "@/lib/addons";
import { CATEGORY_OPTIONS } from "../data/addonsStoreData";
import { useAddonsQuery } from "../hooks/useAddonsQuery";
import { formatNumber } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export interface AddonCategoryFilterProps {
  /** Results per category for the current search and filters. */
  counts: Record<AddonCategory | "all", number>;
}

/** Figma "Category chips". */
export function AddonCategoryFilter({ counts }: AddonCategoryFilterProps) {
  const t = useTranslations("addons.categories");
  const locale = useAppLocale();
  const { query, setQuery } = useAddonsQuery();

  return (
    <FilterPills
      options={CATEGORY_OPTIONS}
      value={query.category}
      onChange={(category) => setQuery({ category })}
      label={t("label")}
      size="md"
      getLabel={(option) => (
        <span className="inline-flex items-center gap-2">
          {t(option)}
          <span className="font-normal opacity-70">{formatNumber(counts[option], locale)}</span>
        </span>
      )}
    />
  );
}
