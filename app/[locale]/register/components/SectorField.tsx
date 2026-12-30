"use client";

import { useTranslations } from "next-intl";
import { ChoiceChips } from "@/app/components/shared/form-handlers/ChoiceChips";
import { FIELD_LABEL_CLASSES } from "@/app/components/shared/form-handlers/fieldStyles";
import { LoadErrorNote } from "@/app/components/shared/LoadErrorNote";
import { useGetSectorsQuery } from "@/app/services/sectors/sectorsApi";
import { useAppLocale } from "@/lib/locale";

interface SectorFieldProps {
  /** The sector's English name: the API takes names, in either language. */
  value: string;
  onChange: (value: string) => void;
  /** Already-translated error message. */
  error?: string;
  disabled?: boolean;
  className?: string;
}

const PLACEHOLDER_CHIPS = 4;

export function SectorField({ value, onChange, error, disabled, className }: SectorFieldProps) {
  const t = useTranslations("trial.form");
  const locale = useAppLocale();
  const { data: sectors, isError, refetch } = useGetSectorsQuery();

  if (sectors) {
    return (
      <ChoiceChips
        label={t("sector")}
        options={sectors.map(({ name }) => ({ value: name.en, label: name[locale] }))}
        value={value}
        onChange={onChange}
        error={error}
        disabled={disabled}
        className={className}
      />
    );
  }

  return (
    <div className={className}>
      <p className={FIELD_LABEL_CLASSES}>{t("sector")}</p>
      {isError ? (
        <LoadErrorNote message={t("sectorsLoadError")} onRetry={refetch} />
      ) : (
        <div aria-busy="true" className="flex flex-wrap gap-2">
          {Array.from({ length: PLACEHOLDER_CHIPS }, (_, index) => (
            <span key={index} aria-hidden="true" className="h-10 w-24 rounded-full bg-surface-alt motion-safe:animate-pulse" />
          ))}
        </div>
      )}
    </div>
  );
}
