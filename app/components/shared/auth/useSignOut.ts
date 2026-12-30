"use client";

import { useCallback } from "react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useLogoutMutation } from "@/app/services/auth/authApi";
import { useSession } from "@/app/store/useSession";
import { useRouter } from "@/i18n/navigation";
import { ROUTES } from "@/lib/routes";

/**
 * Signs the customer out (header account menu, drawer, profile page): ends the session, tells the site (free-trial
 * links and the header switch back at once), confirms it and opens the home page (owner decision 2026-12-03).
 */
export function useSignOut() {
  const t = useTranslations("auth");
  const router = useRouter();
  const { markSignedOut } = useSession();
  const [logout, { isLoading: isSigningOut }] = useLogoutMutation();

  const signOut = useCallback(async () => {
    await logout();
    markSignedOut();
    toast.success(t("signedOutToast"));
    router.replace(ROUTES.home);
  }, [logout, markSignedOut, router, t]);

  return { signOut, isSigningOut };
}
