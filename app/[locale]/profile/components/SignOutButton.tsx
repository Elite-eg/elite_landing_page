"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useTranslations } from "next-intl";
import { FiLogOut } from "react-icons/fi";
import { Button } from "@/app/components/shared/Button";
import { signOut } from "@/app/services/auth/authService";
import { useSession } from "@/app/store/useSession";
import { useRouter } from "@/i18n/navigation";
import { ROUTES } from "@/lib/constants";

/**
 * Signs the customer out on this device, then opens the sign-in page (free-trial links lead to the sign-up again).
 * Shown only while signed in.
 */
export function SignOutButton() {
  const t = useTranslations("profile");
  const router = useRouter();
  const { isSignedIn, markSignedOut } = useSession();
  const [isSigningOut, setIsSigningOut] = useState(false);

  if (!isSignedIn) return null;

  const handleSignOut = async () => {
    setIsSigningOut(true);
    await signOut();
    markSignedOut();
    toast.success(t("signedOutToast"));
    router.replace(ROUTES.login);
  };

  return (
    <Button
      variant="outline"
      icon={<FiLogOut />}
      iconPosition="start"
      flipIconInRtl
      isLoading={isSigningOut}
      onClick={handleSignOut}
    >
      {t("signOut")}
    </Button>
  );
}
