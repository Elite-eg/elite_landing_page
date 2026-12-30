import { pageMetadata } from "@/lib/metadata";
import { ROUTES } from "@/lib/routes";
import { AccountDetailsCard } from "./components/AccountDetailsCard";
import { AccountOverdueNotice } from "./components/AccountOverdueNotice";
import { OverviewSystems } from "./components/OverviewSystems";
import { RecentInvoices } from "./components/RecentInvoices";
import { WelcomeCard } from "./components/WelcomeCard";

export const generateMetadata = pageMetadata({ namespace: "profile.meta", path: ROUTES.account.profile, noIndex: true });

/** Where sign-in and the free trial end: the account at a glance, with ways into its systems and invoices. */
export default function ProfilePage() {
  return (
    <>
      <WelcomeCard />
      <AccountOverdueNotice />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21rem]">
        <OverviewSystems />
        <div className="lg:pt-12">
          <AccountDetailsCard />
        </div>
      </div>

      <RecentInvoices />
    </>
  );
}
