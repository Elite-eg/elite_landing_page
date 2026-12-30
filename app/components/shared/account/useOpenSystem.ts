"use client";

import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useRequestErrorToast } from "@/app/components/shared/auth/useRequestErrorToast";
import { useOpenTenantMutation } from "@/app/services/tenants/tenantsApi";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";

/** blocked: the browser refused the new tab (most do, unless `open` answers a click) · unavailable: the system can't open now. */
export type OpenSystemResult = "opened" | "blocked" | "unavailable" | "failed";

/** Opens a system in a new tab, signed in. Shows why when the request fails; what follows is the caller's. */
export function useOpenSystem(tenantId: string) {
  const t = useTranslations("openSystem");
  const showError = useRequestErrorToast();
  const [openTenant, { isLoading: isOpening }] = useOpenTenantMutation();

  const open = async (): Promise<OpenSystemResult> => {
    // Opened blank before the request: after it, the click no longer counts and the tab would be blocked.
    const tab = window.open("", "_blank");
    if (!tab) return "blocked";
    tab.opener = null;

    try {
      tab.location.replace(await openTenant(tenantId).unwrap());
      return "opened";
    } catch (error) {
      tab.close();
      const { errorCode } = ExtractValidationErrors(error);
      if (errorCode === "TENANT_NOT_AVAILABLE" || errorCode === "TENANT_NOT_FOUND") {
        toast.error(t("unavailableToast"));
        return "unavailable";
      }
      showError(error);
      return "failed";
    }
  };

  return { open, isOpening };
}
