import { getTranslations } from "next-intl/server";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";

interface SubDomainsPageProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = pageMetadata({ namespace: "profile.subDomains.meta", path: ROUTES.account.subDomains, noIndex: true });

/**
 * The customer's Albiruni systems, each opening its own sub-domain. Protected (under `ROUTES.account.profile`).
 * TBD: content.
 */
export default async function SubDomainsPage({ params }: SubDomainsPageProps) {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.subDomains.meta" });

  return <h1 className="sr-only">{t("title")}</h1>;
}
