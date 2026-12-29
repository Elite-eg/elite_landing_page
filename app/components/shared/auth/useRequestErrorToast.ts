"use client";

import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { log } from "@/app/services/logger";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";

const TOO_MANY_REQUESTS_STATUS = 429;
const SECONDS_PER_MINUTE = 60;

/** Shows why a request failed when there is nothing to correct: too many attempts, no connection, anything else. */
export function useRequestErrorToast() {
  const t = useTranslations("auth");

  return (error: unknown) => {
    const { errorCode, retryAfterSeconds = SECONDS_PER_MINUTE, status, isNetworkError } = ExtractValidationErrors(error);

    if (status === TOO_MANY_REQUESTS_STATUS) {
      toast.error(t("tooManyAttemptsToast", { minutes: Math.ceil(retryAfterSeconds / SECONDS_PER_MINUTE) }));
      return;
    }

    log.error("[api] request failed", status, errorCode);
    toast.error(t(isNetworkError ? "errorToast" : "unexpectedErrorToast"));
  };
}
