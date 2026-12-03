"use client";

import { useCallback, useState } from "react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { signOut } from "@/app/services/auth/authService";
import { useSession } from "@/app/store/useSession";
import { useRouter } from "@/i18n/navigation";
import { ROUTES } from "@/lib/routes";

/**
 * Signs the customer out (header account menu, drawer, profile page): clears the session, tells the site (free-trial
 * links and the header switch back at once), confirms it and opens the home page (owner decision 2026-12-03).
 */
export function useSignOut() {
  const t = useTranslations("auth");
  const router = useRouter();
  const { markSignedOut } = useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);

  const signOutNow = useCallback(async () => {
    setIsSigningOut(true);
    await signOut();
    markSignedOut();
    toast.success(t("signedOutToast"));
    router.replace(ROUTES.home);
    setIsSigningOut(false);
  }, [markSignedOut, router, t]);

  return { signOut: signOutNow, isSigningOut };
}
