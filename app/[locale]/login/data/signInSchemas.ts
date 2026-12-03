import { z } from "zod";
import type { CountryCode } from "@/lib/countries";
import { toLatinDigits } from "@/lib/phone";
import { mobileNumberCheck, phoneFieldsSchema } from "@/lib/validation";

/** Error messages are message keys inside the "validation" namespace. */

/** Shortest mobile number accepted in the "email or mobile number" field (digits, with or without the code). */
const MIN_PHONE_DIGITS = 9;

/** An email address, or something that can be a mobile number (digits in either script, spaces, +, -). */
function isEmailOrPhone(value: string): boolean {
  if (value.includes("@")) return z.email().safeParse(value).success;
  const latin = toLatinDigits(value);
  return /^\+?[\d\s-]+$/.test(latin) && latin.replace(/\D/g, "").length >= MIN_PHONE_DIGITS;
}

export const passwordSignInSchema = z.object({
  identifier: z.string().trim().min(1, "identifierRequired").refine(isEmailOrPhone, "identifierInvalid"),
  password: z.string().min(1, "passwordRequired"),
});

export type PasswordSignInValues = z.infer<typeof passwordSignInSchema>;

export const EMPTY_PASSWORD_SIGN_IN: PasswordSignInValues = { identifier: "", password: "" };

/** Sign-in with a code: the mobile number is checked against the automatic code (the visitor's country) until one is picked. */
export const codeSignInSchema = (autoCode: CountryCode) =>
  z.object({ ...phoneFieldsSchema("mobileRequired") }).superRefine(mobileNumberCheck(autoCode));

export type CodeSignInValues = z.infer<ReturnType<typeof codeSignInSchema>>;

export const EMPTY_CODE_SIGN_IN: CodeSignInValues = { phoneCountry: "", phone: "" };
