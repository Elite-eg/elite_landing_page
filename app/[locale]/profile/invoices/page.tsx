import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";

interface InvoicesPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: InvoicesPageProps): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.invoices.meta" });

  return buildPageMetadata({
    locale,
    path: ROUTES.account.invoices,
    title: t("title"),
    description: t("description"),
    noIndex: true,
  });
}

/** The customer's invoices (header account menu). Protected (under `ROUTES.account.profile`). TBD: content. */
export default async function InvoicesPage({ params }: InvoicesPageProps) {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.invoices.meta" });

  return <h1 className="sr-only">{t("title")}</h1>;
}
