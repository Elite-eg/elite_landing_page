"use client";

import { Controller } from "react-hook-form";
import { useTranslations } from "next-intl";
import { ChoiceChips } from "@/app/components/shared/form-handlers/ChoiceChips";
import { FEATURES } from "../data/projectRequestData";
import { useRequestForm } from "../hooks/useRequestForm";
import { RequestStepCard } from "./RequestStepCard";

/** Step 2: what the product should do, as chips (any number, optional). */
export function FeaturesStep() {
  const t = useTranslations("projectRequest.features");
  const { form, disabled } = useRequestForm();
  const options = FEATURES.map((key) => ({ value: key, label: t(`options.${key}`) }));

  return (
    <RequestStepCard step={2} title={t("title")}>
      <Controller
        name="features"
        control={form.control}
        render={({ field }) => (
          <ChoiceChips
            multiple
            hideLabel
            label={t("title")}
            options={options}
            value={field.value}
            onChange={field.onChange}
            disabled={disabled}
          />
        )}
      />
    </RequestStepCard>
  );
}
