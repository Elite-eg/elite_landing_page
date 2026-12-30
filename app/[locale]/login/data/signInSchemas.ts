import { z } from "zod";
import { toLatinDigits } from "@/lib/phone";

// Error messages are keys in the "validation" namespace.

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
