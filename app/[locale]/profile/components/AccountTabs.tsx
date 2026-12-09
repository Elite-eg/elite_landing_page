"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { layoutTransition } from "@/lib/animations";
import { ACCOUNT_MENU_LINKS, ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { SignOutButton } from "./SignOutButton";

/** The overview matches only itself; another tab also covers the pages under it (an invoice → Invoices). */
const isCurrentTab = (pathname: string, href: string) =>
  href === ROUTES.account.profile ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

/** The account pages as tabs (`ACCOUNT_MENU_LINKS`): the navy indicator glides to the page being opened. */
export function AccountTabs() {
  const t = useTranslations("nav");
  const tProfile = useTranslations("profile.nav");
  const pathname = usePathname();
  const indicatorId = useId();

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
      <nav aria-label={tProfile("label")} className="max-w-full">
        <ul className="isolate flex gap-1 overflow-x-auto rounded-full border border-edge bg-surface p-1 shadow-card">
          {ACCOUNT_MENU_LINKS.map(({ href, labelKey, icon: Icon }) => {
            const isCurrent = isCurrentTab(pathname, href);

            return (
              <li key={href} className="shrink-0">
                <Link
                  href={href}
                  aria-current={isCurrent ? "page" : undefined}
                  className={cn(
                    "relative flex items-center gap-2 rounded-full px-4 py-2 text-caption font-medium transition-colors duration-150",
                    isCurrent ? "text-surface delay-100" : "text-ink-700 hover:bg-surface-alt hover:text-primary"
                  )}
                >
                  {isCurrent && (
                    <motion.span
                      layoutId={indicatorId}
                      transition={layoutTransition}
                      className="absolute inset-0 z-10 rounded-full bg-primary"
                      aria-hidden
                    />
                  )}
                  <Icon aria-hidden className="relative z-20 hidden size-4 sm:block" />
                  <span className="relative z-20 whitespace-nowrap">{t(labelKey)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <SignOutButton />
    </div>
  );
}
