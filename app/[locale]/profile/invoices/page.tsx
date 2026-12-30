import { getTranslations } from "next-intl/server";
import { AccountPageHeader } from "@/app/components/shared/account/AccountPageHeader";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";
import { InvoicesContent } from "./components/InvoicesContent";

interface InvoicesPageProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = pageMetadata({ namespace: "profile.invoices.meta", path: ROUTES.account.invoices, noIndex: true });

/** Every invoice of the account, by status and page; each row opens the invoice. */
export default async function InvoicesPage({ params }: InvoicesPageProps) {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.invoices" });

  return (
    <>
      <AccountPageHeader title={t("title")} subtitle={t("subtitle")} />
      <InvoicesContent />
    </>
  );
}
