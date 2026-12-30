import { getTranslations } from "next-intl/server";
import { AccountPageHeader } from "@/app/components/shared/account/AccountPageHeader";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";
import { SubDomainsContent } from "../components/SubDomainsContent";
import { SubDomainsHelp } from "./components/SubDomainsHelp";

interface SubDomainsPageProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = pageMetadata({ namespace: "profile.subDomains.meta", path: ROUTES.account.subDomains, noIndex: true });

/** The customer's Albiruni systems, each opening its own sub-domain in a new tab. */
export default async function SubDomainsPage({ params }: SubDomainsPageProps) {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.subDomains" });

  return (
    <>
      <AccountPageHeader title={t("title")} subtitle={t("subtitle")} />
      <SubDomainsContent />
      <SubDomainsHelp />
    </>
  );
}
