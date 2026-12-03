"use client";

import { useFormContext } from "react-hook-form";
import { useErrorText } from "@/app/components/shared/form-handlers/useErrorText";
import { ATTACHMENT_MAX_MB } from "../data/projectRequestData";
import type { ProjectRequestValues } from "../data/projectRequestSchema";

/** The request form from ProjectRequestForm's FormProvider, plus what every step needs. */
export function useRequestForm() {
  const form = useFormContext<ProjectRequestValues>();
  const errorText = useErrorText({ maxSize: ATTACHMENT_MAX_MB });

  return { form, errors: form.formState.errors, disabled: form.formState.isSubmitting, errorText };
}
