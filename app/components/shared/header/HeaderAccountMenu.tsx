"use client";

import { Menu, MenuButton, MenuItems, MenuSeparator } from "@headlessui/react";
import { useTranslations } from "next-intl";
import { FiChevronDown, FiLogOut, FiUser } from "react-icons/fi";
import { useSession } from "@/app/store/useSession";
import { ACCOUNT_MENU_LINKS, HEADER_GUEST_LINKS, ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { useSignOut } from "../auth/useSignOut";
import { MENU_PANEL_CLASSES } from "../menuStyles";
import { AccountMenuItem, type AccountMenuTone } from "./AccountMenuItem";
import { HeaderTopBarLink } from "./HeaderTopBarLink";

export interface HeaderAccountMenuProps {
  /** Text colour of the trigger / links on the top bar. */
  className?: string;
}

/** Each account page's colour in the menu (navy by default): the sub-domains are the customer's Albiruni systems. */
const LINK_TONES: Partial<Record<string, AccountMenuTone>> = { [ROUTES.account.subDomains]: "albiruni" };

/**
 * The top bar's account entry: "Sign in" for a signed-out visitor; once signed in, "My account" opening a menu with
 * the account pages (`ACCOUNT_MENU_LINKS`) and a red "Sign out" (Headless UI Menu: arrow keys, Escape, type-ahead).
 * The panel drops open and its rows follow one after another.
 */
export function HeaderAccountMenu({ className }: HeaderAccountMenuProps) {
  const t = useTranslations("nav");
  const tAuth = useTranslations("auth");
  const { isSignedIn } = useSession();
  const { signOut } = useSignOut();

  if (!isSignedIn) {
    return HEADER_GUEST_LINKS.map((item) => <HeaderTopBarLink key={item.href} item={item} className={className} />);
  }

  return (
    <Menu>
      <MenuButton
        className={cn(
          "group inline-flex items-center gap-1.5 rounded-sm transition-colors duration-200 ease-out-brand data-[open]:text-surface",
          className
        )}
      >
        <FiUser aria-hidden className="size-3.5 shrink-0 text-secondary" />
        {t("accountMenu.label")}
        <FiChevronDown aria-hidden className="size-3 transition-transform duration-200 ease-out-brand group-data-[open]:rotate-180" />
      </MenuButton>

      <MenuItems transition anchor={{ to: "bottom end", gap: 10, padding: 16 }} className={cn(MENU_PANEL_CLASSES, "w-60")}>
        {ACCOUNT_MENU_LINKS.map(({ href, labelKey, icon }, index) => (
          <AccountMenuItem
            key={href}
            href={href}
            label={t(labelKey)}
            icon={icon}
            tone={LINK_TONES[href] ?? "primary"}
            index={index}
          />
        ))}
        <MenuSeparator className="mx-2 my-1 h-px bg-edge" />
        <AccountMenuItem
          label={tAuth("signOut")}
          icon={FiLogOut}
          tone="danger"
          index={ACCOUNT_MENU_LINKS.length}
          onClick={signOut}
          flipIconInRtl
        />
      </MenuItems>
    </Menu>
  );
}
