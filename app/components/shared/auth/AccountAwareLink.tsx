"use client";

import type { ComponentProps } from "react";
import { useSession } from "@/app/store/useSession";
import { Link } from "@/i18n/navigation";
import { listHref } from "@/lib/routes";

export type AccountAwareLinkProps = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * The locale-aware `Link` for links that come from data lists (home cards, footer): the free-trial entry
 * (`ROUTES.register`) opens the account for a signed-in customer (`listHref`); any other link is unchanged.
 * Rendered by `StretchedLink` and `FooterLink`, so server components keep passing plain hrefs.
 */
export function AccountAwareLink({ href, ...rest }: AccountAwareLinkProps) {
  const { isSignedIn } = useSession();
  return <Link href={listHref(href, isSignedIn)} {...rest} />;
}
