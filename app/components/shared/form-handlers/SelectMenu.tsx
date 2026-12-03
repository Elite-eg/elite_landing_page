"use client";

import { ListboxOption, ListboxOptions } from "@headlessui/react";
import { FiCheck } from "react-icons/fi";
import { cn } from "@/lib/utils";
import { MENU_ITEM_CLASSES, MENU_PANEL_CLASSES } from "../menuStyles";

export interface SelectOption {
  value: string;
  /** Already-translated label. */
  label: string;
}

export interface SelectMenuProps {
  options: readonly SelectOption[];
  /** Side the panel lines up with. Logical: "start" is the right edge in Arabic. */
  anchor?: "bottom" | "bottom start" | "bottom end";
  /** Width, e.g. "w-[var(--button-width)]" to match the field. */
  className?: string;
}

/**
 * Open list of a form Listbox: white panel, one row per option; the selected one is tinted and checked.
 * Modal (Headless UI default): like a native select, the page can't scroll while it's open and a click outside
 * closes it, so the list never drifts away from its field.
 */
export function SelectMenu({ options, anchor = "bottom", className }: SelectMenuProps) {
  return (
    <ListboxOptions
      transition
      anchor={{ to: anchor, gap: 6, padding: 16 }}
      className={cn(MENU_PANEL_CLASSES, "max-h-80 overflow-y-auto", className)}
    >
      {options.map((option) => (
        <ListboxOption
          key={option.value}
          value={option.value}
          className={cn(MENU_ITEM_CLASSES, "group justify-between data-[selected]:bg-surface-alt")}
        >
          <span className="min-w-0">{option.label}</span>
          <FiCheck aria-hidden="true" className="invisible size-4 shrink-0 text-primary group-data-[selected]:visible" />
        </ListboxOption>
      ))}
    </ListboxOptions>
  );
}
