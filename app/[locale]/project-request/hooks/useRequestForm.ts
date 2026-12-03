"use client";

import { useFormContext } from "react-hook-form";
import { useTranslations } from "next-intl";
import { ATTACHMENT_MAX_MB } from "../data/projectRequestData";
import type { ProjectRequestValues } from "../data/projectRequestSchema";

/**
 * The request form inside a step (from ProjectRequestForm's FormProvider), plus what every step needs: `errorText`
 * turns a schema message key into its translated text, `disabled` is true while the request is sending.
 */
export function useRequestForm() {
  const form = useFormContext<ProjectRequestValues>();
  const tValidation = useTranslations("validation");

  const errorText = (key?: string) => (key ? tValidation(key, { maxSize: ATTACHMENT_MAX_MB }) : undefined);

  return { form, errors: form.formState.errors, disabled: form.formState.isSubmitting, errorText };
}
