import { getAddons } from "@/app/services/addons/addonsService";
import { addonsStoreHref, parseAddonsQuery } from "@/lib/addons";
import { ROUTES } from "@/lib/routes";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { AddonsBrowser } from "./components/AddonsBrowser";
import { AddonsHero } from "./components/AddonsHero";
import { AddonsQueryProvider } from "./components/AddonsQueryProvider";

interface AddonsStorePageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = pageMetadata({ namespace: "addons.meta", path: ROUTES.albiruni.addons });

/** Figma v4 "متجر الإضافات · Add-ons". The URL holds the search, filters, sort and page. */
export default async function AddonsStorePage({ params, searchParams }: AddonsStorePageProps) {
  const locale = toAppLocale((await params).locale);
  const requested = parseAddonsQuery(await searchParams);
  const result = await getAddons(requested, locale);
  // The service clamps a page past the end, so the controls follow the page actually shown.
  const query = { ...requested, page: result.page };

  return (
    <AddonsQueryProvider query={query}>
      <AddonsHero />
      <AddonsBrowser result={result} filterKey={addonsStoreHref(query)} />
    </AddonsQueryProvider>
  );
}
