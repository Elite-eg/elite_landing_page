"use client";

import { useClose } from "@headlessui/react";
import { useTranslations } from "next-intl";
import { FiLogOut } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { useSignOut } from "../auth/useSignOut";

export interface HeaderSignOutLinkProps {
  className?: string;
}

/** "Sign out" among the drawer's small links (shaped like `HeaderTopBarLink`, red like the menu's); closes the drawer. */
export function HeaderSignOutLink({ className }: HeaderSignOutLinkProps) {
  const t = useTranslations("auth");
  const close = useClose();
  const { signOut, isSigningOut } = useSignOut();

  return (
    <button
      type="button"
      disabled={isSigningOut}
      onClick={() => {
        close();
        void signOut();
      }}
      className={cn(
        "group inline-flex items-center gap-1.5 rounded-sm text-danger transition-colors duration-200 ease-out-brand hover:text-danger/80",
        className
      )}
    >
      <FiLogOut
        aria-hidden
        className="size-3.5 shrink-0 transition-transform duration-200 ease-out-brand group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
      />
      {t("signOut")}
    </button>
  );
}
