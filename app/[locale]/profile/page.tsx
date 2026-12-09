import { getTranslations } from "next-intl/server";
import { OverdueNotice } from "@/app/components/shared/account/OverdueNotice";
import { SubDomainGrid } from "@/app/components/shared/account/SubDomainGrid";
import { getAccountProfile, getInvoices, getSubDomains } from "@/app/services/account/accountService";
import { summarizeInvoices } from "@/lib/account";
import { formatNumber } from "@/lib/format";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";
import { AccountDetailsCard } from "./components/AccountDetailsCard";
import { OverviewSection } from "./components/OverviewSection";
import { RecentInvoices } from "./components/RecentInvoices";
import { WelcomeCard } from "./components/WelcomeCard";

/** How many systems and invoices the overview previews before its "See all" links. */
const PREVIEW_SYSTEMS = 2;
const PREVIEW_INVOICES = 3;

interface ProfilePageProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = pageMetadata({ namespace: "profile.meta", path: ROUTES.account.profile, noIndex: true });

/** Where sign-in and the free trial end: the account at a glance, with ways into its systems and invoices. */
export default async function ProfilePage({ params }: ProfilePageProps) {
  const locale = toAppLocale((await params).locale);
  const [t, profile, subDomains, invoices] = await Promise.all([
    getTranslations({ locale, namespace: "profile.overview" }),
    getAccountProfile(locale),
    getSubDomains(locale),
    getInvoices(locale),
  ]);
  const summary = summarizeInvoices(invoices);

  return (
    <>
      <WelcomeCard profile={profile} subDomains={subDomains} summary={summary} />
      {summary?.overdue && <OverdueNotice invoice={summary.overdue} />}

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <OverviewSection
          title={t("systems.title")}
          link={{ href: ROUTES.account.subDomains, label: t("systems.viewAll", { count: formatNumber(subDomains.length, locale) }) }}
        >
          <SubDomainGrid subDomains={subDomains.slice(0, PREVIEW_SYSTEMS)} columns={1} titleAs="h3" />
        </OverviewSection>
        <div className="lg:pt-12">
          <AccountDetailsCard profile={profile} />
        </div>
      </div>

      {invoices.length > 0 && (
        <OverviewSection title={t("invoices.title")} link={{ href: ROUTES.account.invoices, label: t("invoices.viewAll") }}>
          <RecentInvoices invoices={invoices.slice(0, PREVIEW_INVOICES)} />
        </OverviewSection>
      )}
    </>
  );
}
