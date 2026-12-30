"use client";

import { useCallback } from "react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useDispatch } from "react-redux";
import { useLogoutMutation } from "@/app/services/auth/authApi";
import { baseApi } from "@/app/services/baseApi";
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
  const dispatch = useDispatch();
  const { markSignedOut } = useSession();
  const [logout, { isLoading: isSigningOut }] = useLogoutMutation();

  const signOut = useCallback(async () => {
    await logout();
    markSignedOut();
    // The next customer to sign in here must not see this one's cached replies.
    dispatch(baseApi.util.resetApiState());
    toast.success(t("signedOutToast"));
    router.replace(ROUTES.home);
  }, [dispatch, logout, markSignedOut, router, t]);

  return { signOut, isSigningOut };
}
