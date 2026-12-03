"use client";

import { MenuItem } from "@headlessui/react";
import { motion } from "framer-motion";
import type { IconType } from "react-icons";
import { FiArrowRight } from "react-icons/fi";
import { Link } from "@/i18n/navigation";
import { menuItemReveal } from "@/lib/animations";
import { cn } from "@/lib/utils";
import { MENU_ITEM_CLASSES } from "../menuStyles";

/** primary: account pages · albiruni: the customer's Albiruni systems · danger: sign out. */
export type AccountMenuTone = "primary" | "albiruni" | "danger";

/** Tinted icon tile that fills with its colour while the row has focus; danger rows are red throughout. */
const TONE_CLASSES: Record<AccountMenuTone, { row: string; tile: string }> = {
  primary: {
    row: "text-body data-[focus]:bg-surface-alt",
    tile: "bg-primary/10 text-primary group-data-[focus]:bg-primary group-data-[focus]:text-surface",
  },
  albiruni: {
    row: "text-body data-[focus]:bg-surface-alt",
    tile: "bg-albiruni/10 text-albiruni group-data-[focus]:bg-albiruni group-data-[focus]:text-surface",
  },
  danger: {
    row: "text-danger data-[focus]:bg-danger/5",
    tile: "bg-danger/10 text-danger group-data-[focus]:bg-danger group-data-[focus]:text-surface",
  },
};

const MotionLink = motion.create(Link);

interface AccountMenuItemProps {
  /** Already-translated label. */
  label: string;
  icon: IconType;
  tone: AccountMenuTone;
  /** Position in the menu: rows drop in one after another (`menuItemReveal`). */
  index: number;
  /** A link row; without it the row is a button (`onClick`). */
  href?: string;
  onClick?: () => void;
  /** Mirror the icon in RTL (directional icons such as sign-out). */
  flipIconInRtl?: boolean;
}

/**
 * One row of the header account menu (Headless UI `MenuItem`: arrow keys, Enter, closes the menu). Link rows show a
 * small arrow that slides in on focus; the icon tile fills with the row's colour.
 */
export function AccountMenuItem({ label, icon: Icon, tone, index, href, onClick, flipIconInRtl }: AccountMenuItemProps) {
  const styles = TONE_CLASSES[tone];
  const className = cn(MENU_ITEM_CLASSES, "group w-full py-2 text-start", styles.row);
  const motionProps = { variants: menuItemReveal, custom: index, initial: "hidden", animate: "visible" } as const;

  const content = (
    <>
      <span
        className={cn(
          "grid size-8 shrink-0 place-items-center rounded-lg transition-colors duration-200 ease-out-brand",
          styles.tile
        )}
      >
        <Icon aria-hidden className={cn("size-4", flipIconInRtl && "rtl:-scale-x-100")} />
      </span>
      <span className="flex-1">{label}</span>
      {href && (
        <FiArrowRight
          aria-hidden
          className={cn(
            "size-3.5 shrink-0 text-content opacity-0 transition duration-200 ease-out-brand",
            "-translate-x-1 rtl:translate-x-1 rtl:-scale-x-100 group-data-[focus]:translate-x-0 group-data-[focus]:opacity-100"
          )}
        />
      )}
    </>
  );

  return (
    <MenuItem>
      {href ? (
        <MotionLink href={href} className={className} {...motionProps}>
          {content}
        </MotionLink>
      ) : (
        <motion.button type="button" onClick={onClick} className={className} {...motionProps}>
          {content}
        </motion.button>
      )}
    </MenuItem>
  );
}
