"use client";

import { useCallback } from "react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useSession } from "@/app/store/useSession";
import { useRouter } from "@/i18n/navigation";
import { ROUTES } from "@/lib/constants";

/**
 * After a successful sign-in (password or code): the site now treats the visitor as signed in (free-trial links open
 * the account), confirms it and opens the account, replacing the sign-in page in history.
 */
export function useCompleteSignIn() {
  const t = useTranslations("login");
  const router = useRouter();
  const { markSignedIn } = useSession();

  return useCallback(() => {
    markSignedIn();
    toast.success(t("signedInToast"));
    router.replace(ROUTES.profile);
  }, [markSignedIn, router, t]);
}
