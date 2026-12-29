"use client";

import { useEffect, useRef } from "react";
import type { FieldValues, Path, UseFormReturn } from "react-hook-form";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { log } from "@/app/services/logger";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";
import type { ApiErrorCode } from "@/lib/types";

/** What a business error does: shows a text (a key in the "validation" namespace) under a field, or anything else. */
export type ErrorsByCode<Values extends FieldValues> = Partial<
  Record<ApiErrorCode, { field: Path<Values>; message: string } | ((retryAfterSeconds: number) => void)>
>;

const TOO_MANY_REQUESTS_STATUS = 429;
const SECONDS_PER_MINUTE = 60;

/**
 * Shows why a form's request was refused: as `errorsByCode` says, on the fields the backend rejected, or as a toast (too
 * many attempts, no connection, anything else).
 */
export function useRequestErrors<Values extends FieldValues>(
  { setError, setFocus, getValues, formState: { isSubmitting } }: UseFormReturn<Values>,
  errorsByCode: ErrorsByCode<Values>
) {
  const t = useTranslations("auth");
  const refusedField = useRef<Path<Values> | null>(null);

  // Fields are disabled while sending: the refused one gets the focus once it's usable again.
  useEffect(() => {
    if (isSubmitting || !refusedField.current) return;
    setFocus(refusedField.current);
    refusedField.current = null;
  }, [isSubmitting, setFocus]);

  const refuse = (field: Path<Values>, message: string) => {
    setError(field, { message });
    refusedField.current ??= field;
  };

  return (error: unknown) => {
    const { errorCode, fieldErrors, retryAfterSeconds = SECONDS_PER_MINUTE, status, isNetworkError } =
      ExtractValidationErrors(error);

    const known = errorCode && errorsByCode[errorCode];
    if (typeof known === "function") return known(retryAfterSeconds);
    if (known) return refuse(known.field, known.message);

    const rejected = (Object.keys(getValues()) as Path<Values>[]).filter((field) => field in fieldErrors);
    if (rejected.length > 0) return rejected.forEach((field) => refuse(field, "fieldRejected"));

    if (status === TOO_MANY_REQUESTS_STATUS) {
      toast.error(t("tooManyAttemptsToast", { minutes: Math.ceil(retryAfterSeconds / SECONDS_PER_MINUTE) }));
      return;
    }

    log.error("[auth] request failed", status, errorCode);
    toast.error(t(isNetworkError ? "errorToast" : "unexpectedErrorToast"));
  };
}
