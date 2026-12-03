import { COMPANY_INFO, EMAIL_URL, WHATSAPP_DISPLAY_PHONE, WHATSAPP_URL } from "@/lib/constants";
import type { ContactChannelContent } from "./ContactChannelCard";
import { PhoneLinks } from "./PhoneLinks";

/** The company's WhatsApp, phones and email as ContactChannelCard contents (contact page, knowledge base support). */
export const COMPANY_CHANNELS: Record<"whatsapp" | "phone" | "email", ContactChannelContent> = {
  whatsapp: { value: <span dir="ltr">{WHATSAPP_DISPLAY_PHONE}</span>, href: WHATSAPP_URL, external: true },
  phone: { value: <PhoneLinks /> },
  email: { value: <span dir="ltr">{COMPANY_INFO.email}</span>, href: EMAIL_URL },
};
