"use client";

import type { UseFormRegisterReturn } from "react-hook-form";
import { useTranslations } from "next-intl";
import { AUTH_LINK_CLASSES } from "@/app/components/shared/auth/authStyles";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import type { SubdomainState } from "../hooks/useSubdomainCheck";

interface SubdomainFieldProps {
  registration: UseFormRegisterReturn;
  check: SubdomainState;
  /** Already-translated error of the form itself. */
  error?: string;
  onUseSuggestion: (subdomain: string) => void;
  disabled?: boolean;
  className?: string;
}

/** The address of the new system. Says whether it is free, and offers a free one when it isn't. */
export function SubdomainField({ registration, check, error, onUseSuggestion, disabled, className }: SubdomainFieldProps) {
  const t = useTranslations("trial.form.subdomain");
  const suggestion = check.status === "unavailable" ? check.suggestion : null;

  return (
    <div aria-live="polite" className={className}>
      <InputField
        label={t("label")}
        placeholder={t("placeholder")}
        dir="ltr"
        inputClassName="rtl:text-end"
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        error={check.status === "unavailable" ? t(`reasons.${check.reason}`) : error}
        hint={check.status === "available" ? t("available", { address: check.address }) : t(`hints.${check.status}`)}
        hintTone={check.status === "available" ? "success" : "neutral"}
        disabled={disabled}
        {...registration}
      />

      {suggestion && (
        <p className="mt-1.5 text-caption text-ink-700">
          {t.rich("suggestion", {
            address: suggestion.address,
            use: (address) => (
              <button
                type="button"
                dir="ltr"
                onClick={() => onUseSuggestion(suggestion.subdomain)}
                disabled={disabled}
                className={AUTH_LINK_CLASSES}
              >
                {address}
              </button>
            ),
          })}
        </p>
      )}
    </div>
  );
}
