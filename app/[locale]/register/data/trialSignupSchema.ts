import { z } from "zod";
import type { ErrorsByCode } from "@/app/components/shared/auth/useRequestErrors";
import { COUNTRY_CODES, type CountryCode } from "@/lib/countries";
import { mobileNumberCheck, newPasswordSchema, phoneFieldsSchema } from "@/lib/validation";

/** The API reads names in small letters. */
export const normalizeSubdomain = (typed: string) => typed.trim().toLowerCase();

/**
 * Error messages are keys in the "validation" namespace. The automatic phone code follows the Country field, so the
 * number is checked against that country until the visitor picks a code.
 */
export const trialSignupSchema = z
  .object({
    name: z.string().trim().min(1, "nameRequired"),
    companyName: z.string().trim().min(1, "companyNameRequired"),
    ...phoneFieldsSchema("mobileRequired"),
    email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
    password: newPasswordSchema,
    /** Optional. Its rules and availability come from the API (`useSubdomainCheck`). */
    subdomain: z.string().transform(normalizeSubdomain),
    country: z.enum(COUNTRY_CODES),
    /** The sector's name, as the API gives it. */
    sector: z.string().min(1, "sectorRequired"),
  })
  .superRefine((values, ctx) => mobileNumberCheck(values.country)(values, ctx));

export type TrialSignupValues = z.infer<typeof trialSignupSchema>;

export const emptyTrialSignupValues = (country: CountryCode): TrialSignupValues => ({
  name: "",
  companyName: "",
  phoneCountry: "",
  phone: "",
  email: "",
  password: "",
  subdomain: "",
  country,
  sector: "",
});

/** What only a change in the form can fix. The API checks both again with the code. */
export const SIGNUP_REFUSALS = {
  ACCOUNT_EXISTS: { field: "email", message: "accountExists" },
  SUBDOMAIN_NOT_AVAILABLE: { field: "subdomain", message: "subdomainUnavailable" },
} as const satisfies ErrorsByCode<TrialSignupValues>;

export type SignupRefusal = (typeof SIGNUP_REFUSALS)[keyof typeof SIGNUP_REFUSALS];
