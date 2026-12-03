"use client";

import { useTranslations } from "next-intl";
import { FiLogOut } from "react-icons/fi";
import { useSignOut } from "@/app/components/shared/auth/useSignOut";
import { Button } from "@/app/components/shared/Button";

/** The profile page's sign-out (same action as the header account menu): opens the home page afterwards. */
export function SignOutButton() {
  const t = useTranslations("auth");
  const { signOut, isSigningOut } = useSignOut();

  return (
    <Button
      variant="outline"
      icon={<FiLogOut />}
      iconPosition="start"
      flipIconInRtl
      isLoading={isSigningOut}
      onClick={signOut}
    >
      {t("signOut")}
    </Button>
  );
}
