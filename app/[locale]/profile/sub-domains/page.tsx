import { getTranslations } from "next-intl/server";
import { FiGlobe } from "react-icons/fi";
import { AccountEmptyState } from "@/app/components/shared/account/AccountEmptyState";
import { AccountPageHeader } from "@/app/components/shared/account/AccountPageHeader";
import { SubDomainGrid } from "@/app/components/shared/account/SubDomainGrid";
import { getSubDomains } from "@/app/services/account/accountService";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";
import { SubDomainsHelp } from "./components/SubDomainsHelp";

interface SubDomainsPageProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = pageMetadata({ namespace: "profile.subDomains.meta", path: ROUTES.account.subDomains, noIndex: true });

/** The customer's Albiruni systems, each opening its own sub-domain in a new tab. */
export default async function SubDomainsPage({ params }: SubDomainsPageProps) {
  const locale = toAppLocale((await params).locale);
  const [t, subDomains] = await Promise.all([
    getTranslations({ locale, namespace: "profile.subDomains" }),
    getSubDomains(locale),
  ]);

  return (
    <>
      <AccountPageHeader title={t("title")} subtitle={t("subtitle")} />
      {subDomains.length > 0 ? (
        <SubDomainGrid subDomains={subDomains} />
      ) : (
        <AccountEmptyState icon={FiGlobe} title={t("empty.title")} text={t("empty.text")} />
      )}
      <SubDomainsHelp />
    </>
  );
}
