import { z } from "zod";
import { PaymentMethod, hasCardFields } from "@/lib/payments";
import { PATTERNS } from "@/lib/validation";

const CARD_CHECKS = [
  { path: "cardNumber", pattern: PATTERNS.cardNumber, message: "cardNumberInvalid" },
  { path: "cardExpiry", pattern: PATTERNS.cardExpiry, message: "cardExpiryInvalid" },
  { path: "cardCvc", pattern: PATTERNS.cardCvc, message: "cardCvcInvalid" },
] as const;

/** Error messages are keys in the "validation" namespace. Card fields are only checked for a method that has them. */
export const paymentSchema = z
  .object({
    method: z.enum(PaymentMethod),
    cardNumber: z.string().trim(),
    cardExpiry: z.string().trim(),
    cardCvc: z.string().trim(),
    cardName: z.string().trim(),
  })
  .superRefine((values, ctx) => {
    if (!hasCardFields(values.method)) return;
    for (const { path, pattern, message } of CARD_CHECKS) {
      // "08 / 27" is fine: spaces are only grouping.
      if (!pattern.test(values[path].replace(/\s+/g, path === "cardNumber" ? " " : ""))) {
        ctx.addIssue({ code: "custom", path: [path], message });
      }
    }
    if (!values.cardName) ctx.addIssue({ code: "custom", path: ["cardName"], message: "cardNameRequired" });
  });

export type PaymentValues = z.infer<typeof paymentSchema>;

export const emptyPaymentValues = (method: PaymentMethod): PaymentValues => ({
  method,
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
  cardName: "",
});
