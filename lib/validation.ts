import { z } from "zod";
import { PASSWORD_LENGTH } from "./auth";
import { COUNTRY_CODES, type CountryCode } from "./countries";
import { isMobileNumber } from "./phone";

/** Shared Zod helpers. Error messages are keys in the `validation` namespace. */
export const PATTERNS = {
  /** 13–19 digits, optionally grouped with spaces or dashes. */
  cardNumber: /^(?:\d[ -]?){12,18}\d$/,
  /** MM/YY */
  cardExpiry: /^(0[1-9]|1[0-2])\/\d{2}$/,
  cardCvc: /^\d{3,4}$/,
} as const;

/** A password being chosen. `useErrorText(PASSWORD_LENGTH)` fills in its message. */
export const newPasswordSchema = z
  .string()
  .min(PASSWORD_LENGTH.min, "passwordLength")
  .max(PASSWORD_LENGTH.max, "passwordLength");

/** A dropdown / chip value: "" (placeholder) until one of `options` is chosen. */
export const choiceOf = (options: readonly string[], message: string) =>
  z.string().refine((value) => options.includes(value), message);

/**
 * Schema fields of `<InputField as="phone">` (spread them into a z.object, then add mobileNumberCheck):
 * `phoneCountry` is the code the visitor picked ("" = automatic, see usePhoneField), `phone` the national number.
 * @param requiredMessage key in "validation" shown when the number is empty
 */
export const phoneFieldsSchema = (requiredMessage = "phoneRequired") => ({
  phoneCountry: z.union([z.enum(COUNTRY_CODES), z.literal("")]),
  phone: z.string().trim().min(1, requiredMessage),
});

/**
 * superRefine for those fields: `phone` must be a mobile number of the picked country, else of `autoCode` (the one
 * usePhoneField shows). Error key: `validation.mobileInvalid` (usePhoneField fills in its values).
 *
 * @example z.object({ ...phoneFieldsSchema() }).superRefine(mobileNumberCheck(country.code))
 */
export const mobileNumberCheck =
  (autoCode: CountryCode) =>
  (values: { phoneCountry: CountryCode | ""; phone: string }, ctx: z.RefinementCtx) => {
    const code = values.phoneCountry || autoCode;
    if (values.phone && !isMobileNumber(code, values.phone)) {
      ctx.addIssue({ code: "custom", path: ["phone"], message: "mobileInvalid" });
    }
  };
