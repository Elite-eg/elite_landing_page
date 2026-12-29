import { z } from "zod";
import { newPasswordSchema } from "@/lib/validation";

// Error messages are keys in the "validation" namespace.

export const requestCodeSchema = z.object({
  email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
});

export type RequestCodeValues = z.infer<typeof requestCodeSchema>;

export const resetPasswordSchema = z
  .object({
    password: newPasswordSchema,
    confirmPassword: z.string(),
  })
  .refine(({ password, confirmPassword }) => password === confirmPassword, {
    path: ["confirmPassword"],
    message: "passwordMismatch",
  });

export type ResetPasswordValues = z.infer<typeof resetPasswordSchema>;
