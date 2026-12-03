import { z } from "zod";
import type { CountryCode } from "@/lib/countries";
import { mobileNumberCheck, phoneFieldsSchema } from "@/lib/validation";

/**
 * Error messages are keys in the "validation" namespace. Built per company country: the phone number is checked
 * against its code until the visitor picks one.
 */
export const companySchema = (country: CountryCode) =>
  z
    .object({
      companyName: z.string().trim().min(1, "companyNameRequired"),
      taxNumber: z.string().trim(),
      contactName: z.string().trim().min(1, "nameRequired"),
      ...phoneFieldsSchema(),
      email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
    })
    .superRefine(mobileNumberCheck(country));

export type CompanyDetails = z.infer<ReturnType<typeof companySchema>>;

export const EMPTY_COMPANY: CompanyDetails = {
  companyName: "",
  taxNumber: "",
  contactName: "",
  phoneCountry: "",
  phone: "",
  email: "",
};
