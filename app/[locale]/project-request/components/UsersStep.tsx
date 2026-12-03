"use client";

import { useId } from "react";
import { Controller } from "react-hook-form";
import { useTranslations } from "next-intl";
import { CheckboxField } from "@/app/components/shared/form-handlers/CheckboxField";
import { FieldFeedback, fieldDescribedBy } from "@/app/components/shared/form-handlers/FieldFeedback";
import { USER_TYPES } from "../data/projectRequestData";
import { useRequestForm } from "../hooks/useRequestForm";
import { RequestStepCard } from "./RequestStepCard";

/** Step 3: who will use the product, as checkbox tiles (at least one). */
export function UsersStep() {
  const t = useTranslations("projectRequest.users");
  const { form, errors, disabled, errorText } = useRequestForm();
  const titleId = useId();
  const groupId = useId();
  const error = errorText(errors.users?.message);

  return (
    <RequestStepCard step={3} title={t("title")} titleId={titleId}>
      <Controller
        name="users"
        control={form.control}
        render={({ field }) => (
          <div>
            <div
              role="group"
              id={groupId}
              aria-labelledby={titleId}
              aria-describedby={fieldDescribedBy(groupId, error)}
              className="grid gap-3 sm:grid-cols-3"
            >
              {USER_TYPES.map((key) => (
                <CheckboxField
                  key={key}
                  variant="tile"
                  label={t(`options.${key}`)}
                  checked={field.value.includes(key)}
                  onChange={(on) => field.onChange(on ? [...field.value, key] : field.value.filter((user) => user !== key))}
                  disabled={disabled}
                />
              ))}
            </div>
            <FieldFeedback fieldId={groupId} error={error} />
          </div>
        )}
      />
    </RequestStepCard>
  );
}
