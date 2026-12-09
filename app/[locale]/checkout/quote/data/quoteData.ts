/** Team sizes above the Business plan's limit. Labels: `checkout.quote.userRanges.<key>`. TBD (owner): the ranges. */
export const QUOTE_USER_RANGES = ["upTo50", "upTo100", "upTo250", "over250"] as const;

/** Labels: `checkout.quote.needs.<key>`. */
export const QUOTE_NEEDS = ["integration", "privateHosting", "customApps", "dataMigration"] as const;

/** Copy: `checkout.quote.next.<key>`. */
export const QUOTE_NEXT_STEPS = ["review", "session", "quote"] as const;
