import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { COMPANY_INFO, EMAIL_URL, WHATSAPP_DISPLAY_PHONE, WHATSAPP_URL } from "@/lib/constants";
import type { AppLocale } from "@/lib/locale";
import { ROUTES } from "@/lib/routes";

const INLINE_LINK_CLASSES = "font-medium text-primary underline underline-offset-2 transition-colors hover:text-primary-dark";

type RichTag = (chunks: ReactNode) => ReactNode;

/** `<privacyLink>`, `<termsLink>`, `<cookiesLink>`, `<slaLink>`, `<refundLink>`: one per `ROUTES.legal` page. */
const POLICY_PAGE_LINKS: Record<string, RichTag> = Object.fromEntries(
  Object.entries(ROUTES.legal).map(([key, href]) => [
    `${key}Link`,
    (chunks: ReactNode) => (
      <Link href={href} className={INLINE_LINK_CLASSES}>
        {chunks}
      </Link>
    ),
  ])
);

/**
 * Values and tags any policy paragraph may use: `{brand}`, `<emailLink>{email}</emailLink>`,
 * `<whatsappLink>{phone}</whatsappLink>`, and a link to another policy page (`<refundLink>…</refundLink>`).
 */
export const policyRichText = (locale: AppLocale) => ({
  brand: COMPANY_INFO.brandName[locale],
  email: COMPANY_INFO.email,
  phone: WHATSAPP_DISPLAY_PHONE,
  emailLink: (chunks: ReactNode) => (
    <a href={EMAIL_URL} dir="ltr" className={INLINE_LINK_CLASSES}>
      {chunks}
    </a>
  ),
  whatsappLink: (chunks: ReactNode) => (
    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" dir="ltr" className={INLINE_LINK_CLASSES}>
      {chunks}
    </a>
  ),
  ...POLICY_PAGE_LINKS,
});
