/**
 * The one look of every dropdown panel (form selects, the header account menu): white, line border, `shadow-lift`,
 * above the header (`z-[130]`). Opens with a soft drop (ease-out), closes a little faster (ease-in).
 */
export const MENU_PANEL_CLASSES =
  "z-[130] flex flex-col gap-1 rounded-2xl border border-edge bg-surface p-2 shadow-lift " +
  // Focus moves into the open panel: no global orange focus ring around it (the active row is tinted instead).
  "outline-none ring-0 focus:outline-none focus-visible:ring-0 focus-visible:ring-offset-0 " +
  "origin-top transition duration-200 ease-out-brand data-[leave]:duration-150 data-[leave]:ease-in " +
  "data-[closed]:-translate-y-1 data-[closed]:scale-[0.97] data-[closed]:opacity-0 motion-reduce:transition-none";

/** A row of a dropdown panel: tinted while it has the keyboard or pointer focus. */
export const MENU_ITEM_CLASSES =
  "flex cursor-pointer select-none items-center gap-3 rounded-lg px-3 py-2.5 text-caption font-medium text-body " +
  "transition-colors duration-150 data-[focus]:bg-surface-alt";
