import { useTranslations } from "next-intl";
import type { AddonDeveloper } from "@/lib/addons";
import { AddonsFilters } from "./AddonsFilters";
import { formatNumber } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";

export interface AddonsToolbarProps {
  total: number;
  developers: AddonDeveloper[];
}

export function AddonsToolbar({ total, developers }: AddonsToolbarProps) {
  const t = useTranslations("addons.results");
  const locale = useAppLocale();

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <h2 aria-live="polite" className="shrink-0 text-lg font-semibold text-body">
        {t("count", { count: total, formatted: formatNumber(total, locale) })}
      </h2>
      <AddonsFilters developers={developers} />
    </div>
  );
}
