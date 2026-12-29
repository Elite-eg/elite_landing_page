"use client";

import { useEffect, useRef } from "react";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";
import type { ApiErrorCode } from "@/lib/types";
import { useRequestErrorToast } from "./useRequestErrorToast";

/** A text (a key in the "validation" namespace) under a field. */
export interface FieldRefusal<Values extends FieldValues> {
  field: Path<Values>;
  message: string;
}

/** What a business error does: refuses a field, or anything else. */
export type ErrorsByCode<Values extends FieldValues> = Partial<
  Record<ApiErrorCode, FieldRefusal<Values> | ((retryAfterSeconds: number) => void)>
>;

const DEFAULT_WAIT_SECONDS = 60;

/**
 * `showError` shows why a form's request was refused: as `errorsByCode` says, on the fields the backend rejected, or as
 * a toast (`useRequestErrorToast`). `refuse` stops a submit on a field, without a request.
 */
export function useRequestErrors<Values extends FieldValues>(
  { setError, setFocus, getValues, formState: { isSubmitting } }: UseFormReturn<Values>,
  errorsByCode: ErrorsByCode<Values>
) {
  const showToast = useRequestErrorToast();
  const refusedField = useRef<Path<Values> | null>(null);

  // Fields are disabled while sending: the refused one gets the focus once it's usable again.
  useEffect(() => {
    if (isSubmitting || !refusedField.current) return;
    setFocus(refusedField.current);
    refusedField.current = null;
  }, [isSubmitting, setFocus]);

  const refuse = ({ field, message }: FieldRefusal<Values>) => {
    setError(field, { message });
    refusedField.current ??= field;
  };

  const showError = (error: unknown) => {
    const { errorCode, fieldErrors, retryAfterSeconds = DEFAULT_WAIT_SECONDS } = ExtractValidationErrors(error);

    const known = errorCode && errorsByCode[errorCode];
    if (typeof known === "function") return known(retryAfterSeconds);
    if (known) return refuse(known);

    const rejected = (Object.keys(getValues()) as Path<Values>[]).filter((field) => field in fieldErrors);
    if (rejected.length > 0) return rejected.forEach((field) => refuse({ field, message: "fieldRejected" }));

    showToast(error);
  };

  return { showError, refuse };
}
