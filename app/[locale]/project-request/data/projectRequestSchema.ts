import { z } from "zod";
import type { CountryCode } from "@/lib/countries";
import { choiceOf, mobileNumberCheck, phoneFieldsSchema } from "@/lib/validation";
import {
  ATTACHMENT_EXTENSIONS,
  ATTACHMENT_MAX_BYTES,
  DEFAULT_MARKET,
  DEFAULT_TIMING,
  FEATURES,
  LAUNCH_MARKETS,
  LAUNCH_TIMINGS,
  PRODUCT_TYPE_KEYS,
  USER_TYPES,
} from "./projectRequestData";

const extensionOf = (file: File) => file.name.split(".").pop()?.toLowerCase() ?? "";

/** The optional attachment: none, or one file of an accepted type within the size limit. */
const attachmentSchema = z
  .custom<File | null>((value) => value === null || (typeof File !== "undefined" && value instanceof File))
  .refine((file) => !file || (ATTACHMENT_EXTENSIONS as readonly string[]).includes(extensionOf(file)), "attachmentTypeInvalid")
  .refine((file) => !file || file.size <= ATTACHMENT_MAX_BYTES, "attachmentTooLarge");

/**
 * Error messages are message keys inside the "validation" namespace. Built per country (the visitor's): the mobile
 * number is checked against its code until the visitor picks one.
 */
export const projectRequestSchema = (country: CountryCode) =>
  z
    .object({
      productType: choiceOf(PRODUCT_TYPE_KEYS, "productTypeRequired"),
      features: z.array(z.enum(FEATURES)),
      users: z.array(z.enum(USER_TYPES)).min(1, "usersRequired"),
      launchMarket: z.enum(LAUNCH_MARKETS),
      launchTiming: z.enum(LAUNCH_TIMINGS),
      description: z.string().trim().min(1, "ideaRequired"),
      attachment: attachmentSchema,
      fullName: z.string().trim().min(1, "nameRequired"),
      companyName: z.string().trim(),
      ...phoneFieldsSchema("phoneRequired"),
      email: z.string().trim().min(1, "emailRequired").email("emailInvalid"),
    })
    .superRefine(mobileNumberCheck(country));

export type ProjectRequestValues = z.infer<ReturnType<typeof projectRequestSchema>>;

/** What the confirmation repeats: the answers, with the phone in international form. The file itself is not kept. */
export type SentProjectRequest = Omit<ProjectRequestValues, "phoneCountry" | "attachment">;

/** Empty form: nothing chosen, the market at the visitor's country, the phone code automatic (""). */
export const emptyProjectRequest = (country: CountryCode): ProjectRequestValues => ({
  productType: "",
  features: [],
  users: [],
  launchMarket: DEFAULT_MARKET[country],
  launchTiming: DEFAULT_TIMING,
  description: "",
  attachment: null,
  fullName: "",
  companyName: "",
  phoneCountry: "",
  phone: "",
  email: "",
});

/** Multipart body for `API_ENDPOINTS.projectRequest`: one entry per answer (lists repeat their key), plus the file. */
export function toProjectRequestFormData(request: SentProjectRequest, attachment: File | null): FormData {
  const body = new FormData();
  for (const [key, value] of Object.entries(request)) {
    for (const item of Array.isArray(value) ? value : [value]) body.append(key, item);
  }
  if (attachment) body.append("attachment", attachment);
  return body;
}
