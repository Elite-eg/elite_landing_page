"use client";

import { useCallback } from "react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useSession } from "@/app/store/useSession";
import { useRouter } from "@/i18n/navigation";
import { ROUTES } from "@/lib/routes";

/**
 * After a successful sign-in (password or code): the site now treats the visitor as signed in (header account menu,
 * free-trial links), confirms it and opens `next` (the protected page they asked for) or the account, replacing the
 * sign-in page in history.
 */
export function useCompleteSignIn(next: string = ROUTES.account.profile) {
  const t = useTranslations("login");
  const router = useRouter();
  const { markSignedIn } = useSession();

  return useCallback(() => {
    markSignedIn();
    toast.success(t("signedInToast"));
    router.replace(next);
  }, [markSignedIn, next, router, t]);
}
