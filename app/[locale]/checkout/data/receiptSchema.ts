import { z } from "zod";
import { RECEIPT_EXTENSIONS, RECEIPT_MAX_BYTES } from "./checkoutData";

const extensionOf = (file: File) => file.name.split(".").pop()?.toLowerCase() ?? "";

/** Error messages are keys in the "validation" namespace (`attachmentTooLarge` takes `{maxSize}`). */
export const receiptSchema = z.object({
  receipt: z
    .custom<File | null>((value) => value === null || (typeof File !== "undefined" && value instanceof File))
    .refine((file) => file !== null, "receiptRequired")
    .refine((file) => !file || (RECEIPT_EXTENSIONS as readonly string[]).includes(extensionOf(file)), "receiptTypeInvalid")
    .refine((file) => !file || file.size <= RECEIPT_MAX_BYTES, "attachmentTooLarge"),
});

export type ReceiptValues = z.infer<typeof receiptSchema>;
