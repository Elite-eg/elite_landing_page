import { z } from "zod";
import type { CompanyInvoiceDetails } from "@/lib/subscriptions";
import { SAMPLE_ACCOUNT_USAGE } from "./checkoutData";

/** Error messages are keys in the "validation" namespace. Built per plan: users go up to its limit (`{max}`). */
export const companySchema = (maxUsers: number) =>
  z.object({
    legalName: z.string().trim().min(1, "legalNameRequired"),
    commercialRegister: z.string().trim().min(1, "commercialRegisterRequired"),
    taxId: z.string().trim().min(1, "taxIdRequired"),
    address: z.string().trim().min(1, "addressRequired"),
    users: z
      .number({ error: "userCountInvalid" })
      .int("userCountInvalid")
      .min(1, "userCountInvalid")
      .max(maxUsers, "userCountInvalid"),
  });

export type CompanyValues = CompanyInvoiceDetails & { users: number };

export const emptyCompanyValues = (maxUsers: number): CompanyValues => ({
  legalName: "",
  commercialRegister: "",
  taxId: "",
  address: "",
  users: Math.min(SAMPLE_ACCOUNT_USAGE.users, maxUsers),
});
