import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";

interface SubDomainsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: SubDomainsPageProps): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.subDomains.meta" });

  return buildPageMetadata({
    locale,
    path: ROUTES.account.subDomains,
    title: t("title"),
    description: t("description"),
    noIndex: true,
  });
}

/**
 * The customer's Albiruni systems, each opening its own sub-domain (header account menu). Protected (under
 * `ROUTES.account.profile`). TBD: content.
 */
export default async function SubDomainsPage({ params }: SubDomainsPageProps) {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.subDomains.meta" });

  return <h1 className="sr-only">{t("title")}</h1>;
}
