import { z } from "zod";
import { CODE_LENGTH } from "@/lib/auth";

/** Error messages are message keys inside the "validation" namespace. */
export const verifyCodeSchema = z.object({
  code: z.string().min(1, "codeRequired").length(CODE_LENGTH, "codeIncomplete"),
});

export type VerifyCodeValues = z.infer<typeof verifyCodeSchema>;
