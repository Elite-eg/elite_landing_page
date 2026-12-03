import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { AUTH_LINK_CLASSES } from "./authStyles";

export interface AuthSwitchLinkProps {
  href: string;
  /** The whole line is the link: "Have an account? Sign in". */
  children: ReactNode;
  className?: string;
}

/** Centred line under an account card leading to the other way in (sign-in ↔ free trial). */
export function AuthSwitchLink({ href, children, className }: AuthSwitchLinkProps) {
  return (
    <p className={cn("text-center text-caption", className)}>
      <Link href={href} className={AUTH_LINK_CLASSES}>
        {children}
      </Link>
    </p>
  );
}
