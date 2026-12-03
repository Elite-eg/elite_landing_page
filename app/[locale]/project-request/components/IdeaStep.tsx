"use client";

import { Controller } from "react-hook-form";
import { useTranslations } from "next-intl";
import { FileField } from "@/app/components/shared/form-handlers/FileField";
import { InputField } from "@/app/components/shared/form-handlers/InputField";
import { ATTACHMENT_ACCEPT, ATTACHMENT_MAX_MB } from "../data/projectRequestData";
import { useRequestForm } from "../hooks/useRequestForm";
import { RequestStepCard } from "./RequestStepCard";

/** Step 5: the idea in the visitor's words, plus one optional file (checked as soon as it is picked). */
export function IdeaStep() {
  const t = useTranslations("projectRequest.idea");
  const { form, errors, disabled, errorText } = useRequestForm();

  return (
    <RequestStepCard step={5} title={t("title")}>
      <div className="flex flex-col gap-3.5">
        <InputField
          as="textarea"
          rows={4}
          label={t("description")}
          placeholder={t("descriptionPlaceholder")}
          error={errorText(errors.description?.message)}
          disabled={disabled}
          inputClassName="min-h-[6.875rem]"
          {...form.register("description")}
        />
        <Controller
          name="attachment"
          control={form.control}
          render={({ field }) => (
            <FileField
              label={t("attachment")}
              hint={t("attachmentHint", { maxSize: ATTACHMENT_MAX_MB })}
              accept={ATTACHMENT_ACCEPT}
              removeLabel={t("removeAttachment")}
              value={field.value}
              onChange={(file) => {
                field.onChange(file);
                void form.trigger("attachment");
              }}
              error={errorText(errors.attachment?.message)}
              disabled={disabled}
            />
          )}
        />
      </div>
    </RequestStepCard>
  );
}
