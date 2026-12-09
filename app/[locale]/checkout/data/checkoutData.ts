import type { CountryCode } from "@/lib/countries";
import type { LocalizedText } from "@/lib/locale";
import type { BillingCycle } from "@/lib/plans";

/** Copy: `checkout.steps.<key>`. */
export const CHECKOUT_STEPS = ["plan", "company", "payment", "confirmation"] as const;

export type CheckoutStep = (typeof CHECKOUT_STEPS)[number];

/** Billing chips in display order; the first is chosen unless the link says otherwise (`?billing=`). */
export const BILLING_OPTIONS: readonly BillingCycle[] = ["monthly", "yearly"];

export const DEFAULT_BILLING = BILLING_OPTIONS[0];

/** What the trial account keeps after upgrading. Copy: `checkout.plan.keep.<key>`. */
export const KEPT_ON_UPGRADE = ["data", "team", "apps"] as const;

/** Copy: `checkout.activated.next.<key>`. */
export const ACTIVATION_NEXT_STEPS = ["invoice", "team"] as const;

/** DRAFT SAMPLE / TODO(api): the signed-in trial account's usage (plan step subtitle, the users field's start). */
export const SAMPLE_ACCOUNT_USAGE = { users: 4, apps: 6 } as const;

/** DRAFT SAMPLE / TBD (owner): the bank account transfers go to, per country. */
export const SAMPLE_BANK_ACCOUNTS: Record<CountryCode, { bankName: LocalizedText; iban: string }> = {
  EG: { bankName: { ar: "بنك مصر", en: "Banque Misr" }, iban: "EG00 0000 0000 0000 0000 0000 0000 0" },
  SA: { bankName: { ar: "البنك الأهلي السعودي", en: "Saudi National Bank" }, iban: "SA00 0000 0000 0000 0000 0000" },
};

/** Bank transfer receipt: a photo or a PDF. */
export const RECEIPT_EXTENSIONS = ["jpg", "jpeg", "png", "webp", "heic", "pdf"] as const;

export const RECEIPT_ACCEPT = RECEIPT_EXTENSIONS.map((extension) => `.${extension}`).join(",");

export const RECEIPT_MAX_MB = 10;

export const RECEIPT_MAX_BYTES = RECEIPT_MAX_MB * 1024 * 1024;
