import { z } from "zod";
import type { CountryCode } from "@/lib/countries";
import { SECTOR_KEYS } from "@/lib/sectors";
import { choiceOf, mobileNumberCheck, phoneFieldsSchema } from "@/lib/validation";
import { QUOTE_NEEDS, QUOTE_USER_RANGES } from "./quoteData";

/**
 * Error messages are keys in the "validation" namespace. Built per visitor country: the mobile number is checked
 * against its code until the visitor picks one.
 */
export const quoteSchema = (country: CountryCode) =>
  z
    .object({
      companyName: z.string().trim().min(1, "companyNameRequired"),
      fullName: z.string().trim().min(1, "nameRequired"),
      ...phoneFieldsSchema("mobileRequired"),
      email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
      userRange: choiceOf(QUOTE_USER_RANGES, "userRangeRequired"),
      sector: choiceOf(SECTOR_KEYS, "sectorRequired"),
      needs: z.array(z.enum(QUOTE_NEEDS)),
      details: z.string().trim(),
    })
    .superRefine(mobileNumberCheck(country));

export type QuoteValues = z.infer<ReturnType<typeof quoteSchema>>;

/** What `API_ENDPOINTS.subscriptions.quote` receives: the phone in international form. */
export type QuoteRequest = Omit<QuoteValues, "phoneCountry">;

export const EMPTY_QUOTE: QuoteValues = {
  companyName: "",
  fullName: "",
  phoneCountry: "",
  phone: "",
  email: "",
  userRange: QUOTE_USER_RANGES[0],
  sector: SECTOR_KEYS[0],
  needs: [],
  details: "",
};
