"use client";

import { useCallback } from "react";
import toast from "react-hot-toast";
import { saveSession } from "@/app/services/auth/authSession";
import { useSession } from "@/app/store/useSession";
import { useRouter } from "@/i18n/navigation";
import type { AuthSession } from "@/lib/auth";
import { ROUTES } from "@/lib/routes";

/**
 * Signs the customer in with the session of a confirmed code: saves it, tells the site, shows `message` (already
 * translated), and replaces the current page in history with `next`.
 */
export function useCompleteSignIn(next: string = ROUTES.account.profile) {
  const router = useRouter();
  const { markSignedIn } = useSession();

  return useCallback(
    (session: AuthSession, message: string) => {
      saveSession(session);
      markSignedIn();
      toast.success(message);
      router.replace(next);
    },
    [markSignedIn, next, router]
  );
}
