import { Container } from "@/app/components/shared/Container";
import { getAddonPurchases } from "@/app/services/addons/addonsService";
import { ROUTES } from "@/lib/routes";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { MyPurchasesEmpty } from "./components/MyPurchasesEmpty";
import { MyPurchasesHeader } from "./components/MyPurchasesHeader";
import { PurchaseList } from "./components/PurchaseList";

/** Per-customer data (and whether free updates still run today): rendered per request, never cached. */
export const dynamic = "force-dynamic";

interface MyPurchasesPageProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = pageMetadata({ namespace: "addons.myPurchases.meta", path: ROUTES.albiruni.myPurchases, noIndex: true });

/** No Figma frame yet: built from the purchase-complete page's parts. */
export default async function MyPurchasesPage({ params }: MyPurchasesPageProps) {
  const locale = toAppLocale((await params).locale);
  const purchases = await getAddonPurchases(locale);

  return (
    <div className="bg-surface-alt pb-16 pt-12 sm:pb-24 sm:pt-16">
      <Container className="flex max-w-[69rem] flex-col gap-8">
        <MyPurchasesHeader />
        {purchases.length > 0 ? <PurchaseList purchases={purchases} /> : <MyPurchasesEmpty />}
      </Container>
    </div>
  );
}
