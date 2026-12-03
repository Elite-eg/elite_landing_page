/** Every dropdown panel (form selects, header account menu); `z-[130]` keeps it above the header. */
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
