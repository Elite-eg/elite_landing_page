/**
 * Tab order; each id is its section's anchor (the page itself shows the media first, as in the Figma).
 * Labels: `addons.details.tabs.<id>`.
 */
export const ADDON_SECTIONS = ["description", "media", "installation", "reviews", "changelog"] as const;

export type AddonSectionId = (typeof ADDON_SECTIONS)[number];
