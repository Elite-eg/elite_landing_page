"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { CheckboxField } from "@/app/components/shared/form-handlers/CheckboxField";
import { FieldFeedback, fieldDescribedBy } from "@/app/components/shared/form-handlers/FieldFeedback";
import { LoadErrorNote } from "@/app/components/shared/LoadErrorNote";
import { formatList } from "@/lib/format";
import { useAppLocale } from "@/lib/locale";
import { includedPlugins, type Plugin } from "@/lib/tenants";
import { cn } from "@/lib/utils";

interface PluginPickerProps {
  /** Undefined while loading. */
  plugins: Plugin[] | undefined;
  isError: boolean;
  onRetry: () => void;
  /** Chosen plugin ids (the ones the server adds are shown, not stored). */
  value: string[];
  onChange: (value: string[]) => void;
  /** Already-translated error message. */
  error?: string;
  disabled?: boolean;
  className?: string;
}

const PLACEHOLDER_TILES = 6;

/** The plugins as checkbox tiles. A requirement of a chosen plugin shows as included (checked, locked). */
export function PluginPicker({ plugins, isError, onRetry, value, onChange, error, disabled, className }: PluginPickerProps) {
  const t = useTranslations("trial.plugins");
  const locale = useAppLocale();
  const groupId = useId();

  if (isError) return <LoadErrorNote message={t("loadError")} onRetry={onRetry} className={className} />;

  if (!plugins) {
    return (
      <div aria-busy="true" className={cn("grid gap-3 sm:grid-cols-2", className)}>
        <span className="sr-only">{t("loading")}</span>
        {Array.from({ length: PLACEHOLDER_TILES }, (_, index) => (
          <span key={index} aria-hidden="true" className="h-[4.5rem] rounded-xl bg-surface-alt motion-safe:animate-pulse" />
        ))}
      </div>
    );
  }

  const included = includedPlugins(plugins, value);
  const nameOf = (id: string) => plugins.find((plugin) => plugin.id === id)?.name[locale] ?? id;

  return (
    <div className={className}>
      <div
        role="group"
        id={groupId}
        aria-label={t("groupLabel")}
        aria-describedby={fieldDescribedBy(groupId, error)}
        className="grid gap-3 sm:grid-cols-2"
      >
        {plugins.map(({ id, name, description }) => {
          const neededBy = included.get(id);
          return (
            <CheckboxField
              key={id}
              variant="tile"
              checked={value.includes(id) || Boolean(neededBy)}
              onChange={(on) => onChange(on ? [...value, id] : value.filter((chosen) => chosen !== id))}
              disabled={disabled || Boolean(neededBy)}
              label={
                <span className="flex flex-col gap-0.5">
                  <span>{name[locale]}</span>
                  {description[locale] && <span className="font-normal text-content">{description[locale]}</span>}
                  {neededBy && (
                    <span className="font-normal text-secondary-dark">
                      {t("includedWith", { names: formatList(neededBy.map(nameOf), locale) })}
                    </span>
                  )}
                </span>
              }
            />
          );
        })}
      </div>
      <FieldFeedback fieldId={groupId} error={error} />
    </div>
  );
}
