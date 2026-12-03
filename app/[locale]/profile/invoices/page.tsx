import { getTranslations } from "next-intl/server";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";

interface InvoicesPageProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = pageMetadata({ namespace: "profile.invoices.meta", path: ROUTES.account.invoices, noIndex: true });

/** Protected (under `ROUTES.account.profile`). TBD: content. */
export default async function InvoicesPage({ params }: InvoicesPageProps) {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.invoices.meta" });

  return <h1 className="sr-only">{t("title")}</h1>;
}
