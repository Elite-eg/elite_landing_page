import { z } from "zod";
import { COUNTRY_CODES, type CountryCode } from "@/lib/countries";
import { SECTOR_KEYS, type SectorKey } from "@/lib/sectors";
import { choiceOf, mobileNumberCheck, phoneFieldsSchema } from "@/lib/validation";

/**
 * Error messages are message keys inside the "validation" namespace. The automatic phone code follows the Country
 * field, so the number is checked against that country until the visitor picks a code.
 */
export const trialSignupSchema = z
  .object({
    name: z.string().trim().min(1, "nameRequired"),
    companyName: z.string().trim().min(1, "companyNameRequired"),
    ...phoneFieldsSchema("mobileRequired"),
    email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
    country: z.enum(COUNTRY_CODES),
    sector: choiceOf(SECTOR_KEYS, "sectorRequired"),
  })
  .superRefine((values, ctx) => mobileNumberCheck(values.country)(values, ctx));

export type TrialSignupValues = z.infer<typeof trialSignupSchema>;

/** Empty form: the country starts at the visitor's, the sector at the one picked on the pricing page (if any). */
export const emptyTrialSignupValues = (country: CountryCode, sector: SectorKey | ""): TrialSignupValues => ({
  name: "",
  companyName: "",
  phoneCountry: "",
  phone: "",
  email: "",
  country,
  sector,
});
