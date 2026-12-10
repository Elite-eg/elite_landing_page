import { ROUTES } from "@/lib/routes";

/** Keys map to `policies.<key>` in messages. Add a policy here + its copy to get a new policy page. */
export type PolicyKey = "privacy" | "terms" | "cookies" | "sla" | "refund";

/**
 * What a section shows under its title. From `policies.<policy>.sections.<section>.<block>`: `text` a paragraph
 * (rich text, tags in policyRichText.tsx), `list` a string array, `table` a `PolicyTableContent`. Built in code:
 * `cookieChoices` the visitor's cookie switches.
 */
export type PolicyBlock = "text" | "list" | "table" | "cookieChoices";

/** Table copy in messages: header row + body rows. The first cell of each row labels it (plan, severity, …). */
export interface PolicyTableContent {
  columns: string[];
  rows: string[][];
}

export interface PolicySectionConfig {
  /** Key inside `policies.<policy>.sections`, also the section's anchor id (table of contents). */
  key: string;
  blocks: readonly PolicyBlock[];
}

export interface PolicyConfig {
  route: string;
  /** "Last updated" date (ISO, Cairo calendar day). */
  updatedAt: string;
  sections: readonly PolicySectionConfig[];
}

export const POLICIES: Record<PolicyKey, PolicyConfig> = {
  privacy: {
    route: ROUTES.legal.privacy,
    updatedAt: "2026-12-10",
    sections: [
      { key: "whoWeAre", blocks: ["text"] },
      { key: "collect", blocks: ["text", "list"] },
      { key: "use", blocks: ["list"] },
      { key: "sharing", blocks: ["text", "list"] },
      { key: "retention", blocks: ["text"] },
      { key: "cookies", blocks: ["text"] },
      { key: "rights", blocks: ["text", "list"] },
      { key: "changes", blocks: ["text"] },
      { key: "contact", blocks: ["text"] },
    ],
  },
  terms: {
    route: ROUTES.legal.terms,
    updatedAt: "2026-12-10",
    sections: [
      { key: "about", blocks: ["text"] },
      { key: "account", blocks: ["list"] },
      { key: "subscription", blocks: ["text", "list"] },
      { key: "acceptableUse", blocks: ["text", "list"] },
      { key: "yourData", blocks: ["text"] },
      { key: "intellectualProperty", blocks: ["text"] },
      { key: "thirdParty", blocks: ["text"] },
      { key: "liability", blocks: ["text"] },
      { key: "changes", blocks: ["text"] },
      { key: "law", blocks: ["text"] },
      { key: "contact", blocks: ["text"] },
    ],
  },
  cookies: {
    route: ROUTES.legal.cookies,
    updatedAt: "2026-12-10",
    sections: [
      { key: "choices", blocks: ["text", "cookieChoices"] },
      { key: "about", blocks: ["text"] },
      { key: "browser", blocks: ["text"] },
      { key: "contact", blocks: ["text"] },
    ],
  },
  sla: {
    route: ROUTES.legal.sla,
    updatedAt: "2026-10-11",
    sections: [
      { key: "availability", blocks: ["text", "table"] },
      { key: "support", blocks: ["table"] },
      { key: "responseTimes", blocks: ["text", "table"] },
      { key: "maintenance", blocks: ["text"] },
      { key: "backup", blocks: ["text"] },
      { key: "credits", blocks: ["text", "table"] },
      { key: "exclusions", blocks: ["list"] },
    ],
  },
  refund: {
    route: ROUTES.legal.refund,
    updatedAt: "2026-10-11",
    sections: [
      { key: "freeTrial", blocks: ["text"] },
      { key: "monthly", blocks: ["list"] },
      { key: "annual", blocks: ["list"] },
      { key: "planChange", blocks: ["list"] },
      { key: "refundMethod", blocks: ["text"] },
      { key: "dataAfterCancel", blocks: ["text"] },
      { key: "customProjects", blocks: ["text"] },
      { key: "contact", blocks: ["text"] },
    ],
  },
};
