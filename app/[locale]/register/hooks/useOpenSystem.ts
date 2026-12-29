"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useRequestErrorToast } from "@/app/components/shared/auth/useRequestErrorToast";
import { useOpenTenantMutation } from "@/app/services/tenants/tenantsApi";
import { useRouter } from "@/i18n/navigation";
import { ExtractValidationErrors } from "@/lib/ExtractValidationErrors";
import { ROUTES } from "@/lib/routes";

/**
 * Opens the system in a new tab, signed in, and this tab goes to the account. `isBlocked`: the browser refused the new
 * tab. Most do, unless `open` answers a click.
 */
export function useOpenSystem(tenantId: string) {
  const t = useTranslations("trial.setup");
  const router = useRouter();
  const showError = useRequestErrorToast();
  const [openTenant, { isLoading: isOpening }] = useOpenTenantMutation();

  const [isBlocked, setIsBlocked] = useState(false);

  const open = async () => {
    // Opened blank before the request: after it, the click no longer counts and the tab would be blocked.
    const tab = window.open("", "_blank");
    setIsBlocked(!tab);
    if (!tab) return;
    tab.opener = null;

    try {
      tab.location.replace(await openTenant(tenantId).unwrap());
      router.replace(ROUTES.account.profile);
    } catch (error) {
      tab.close();
      const { errorCode } = ExtractValidationErrors(error);
      if (errorCode === "TENANT_NOT_AVAILABLE" || errorCode === "TENANT_NOT_FOUND") toast.error(t("unavailableToast"));
      else showError(error);
    }
  };

  return { open, isOpening, isBlocked };
}
