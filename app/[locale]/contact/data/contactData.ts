import type { IconType } from "react-icons";
import { FaWhatsapp } from "react-icons/fa6";
import { FiMail, FiMapPin, FiMessageSquare, FiPhone } from "react-icons/fi";
import type { ContactChannelTone } from "@/app/components/shared/ContactChannelCard";

/** Copy: `contact.channels.<key>.title` (+ `.value` for maher). */
export type ContactChannelKey = "whatsapp" | "maher" | "phone" | "email" | "address";

interface ContactChannel {
  key: ContactChannelKey;
  icon: IconType;
  tone: ContactChannelTone;
}

export const CONTACT_CHANNELS: ContactChannel[] = [
  { key: "whatsapp", icon: FaWhatsapp, tone: "whatsapp" },
  { key: "maher", icon: FiMessageSquare, tone: "warm" },
  { key: "phone", icon: FiPhone, tone: "muted" },
  { key: "email", icon: FiMail, tone: "muted" },
  { key: "address", icon: FiMapPin, tone: "muted" },
];

/** Labels: `contact.form.companySizes.<key>`. TBD: owner to confirm the ranges. */
export const COMPANY_SIZES = ["micro", "small", "medium", "large", "enterprise"] as const;

/** Labels: `contact.form.needs.<key>`. */
export const CONTACT_NEEDS = [
  "albiruniDistribution",
  "albiruniFieldSales",
  "albiruniCarService",
  "consulting",
  "webApps",
  "mobileApps",
  "erp",
  "ai",
  "other",
] as const;
