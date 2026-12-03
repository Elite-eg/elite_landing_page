"use client";

import { useCallback } from "react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { useSession } from "@/app/store/useSession";
import { useRouter } from "@/i18n/navigation";
import { ROUTES } from "@/lib/routes";

/** After a sign-in: marks the session, confirms it, and replaces the sign-in page in history with `next`. */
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
