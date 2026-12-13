import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge taught the custom theme keys, so it doesn't read `text-h3` as a color and resolves conflicts with
 * `max-w-container`, `shadow-card`, etc. Keep in sync with tailwind.config.js / globals.css.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["display", "h2", "h3", "body-lg", "caption"],
      shadow: ["card", "card-hover", "lift", "widget", "glow", "glow-accent"],
      container: ["container"],
      ease: ["out-brand", "back"],
      font: ["heading", "logo"],
    },
    classGroups: {
      "bg-image": ["bg-dot-grid", "bg-dot-grid-light", "bg-line-grid-light", "bg-square-grid-light"],
    },
  },
});

/** Combines Tailwind classes: clsx for conditions, tailwind-merge so the later class wins a conflict. */
/** True when the text has Arabic letters (a name that may be written in either script picks its font by it). */
export const hasArabicScript = (text: string): boolean => /\p{Script=Arabic}/u.test(text);

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
