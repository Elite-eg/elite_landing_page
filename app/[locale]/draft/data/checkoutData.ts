import { countryByCode, type CountryCode } from "@/lib/countries";
import type { LocalizedText } from "@/lib/locale";

export type CheckoutStep = "company" | "payment" | "result";

/** Copy: `checkout.steps.<key>`. */
export const CHECKOUT_STEPS = ["company", "payment", "activation"] as const;

/**
 * DRAFT SAMPLE VALUES — replace with confirmed Albiruni pricing and the real order from the backend.
 * `subtotals`: yearly price before VAT, in the country's currency.
 */
export const SAMPLE_ORDER = {
  orderNumber: "ET-10482",
  users: 5,
  subtotals: { EG: 12000, SA: 2400 } satisfies Record<CountryCode, number>,
} as const;

/** DRAFT SAMPLE — real bank accounts are TBD (owner to provide). */
export const SAMPLE_BANK_ACCOUNTS: Record<CountryCode, { bankName: LocalizedText; iban: string }> = {
  EG: { bankName: { ar: "بنك مصر", en: "Banque Misr" }, iban: "EG00 0000 0000 0000 0000 0000 0000 0" },
  SA: { bankName: { ar: "البنك الأهلي السعودي", en: "Saudi National Bank" }, iban: "SA00 0000 0000 0000 0000 0000" },
};

export function getOrderTotals(country: CountryCode) {
  const { currency, vatRate } = countryByCode(country);
  const subtotal = SAMPLE_ORDER.subtotals[country];
  const vat = Math.round(subtotal * vatRate);
  return { currency, subtotal, vatRate, vat, total: subtotal + vat };
}
