import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { NEXT_QUERY_KEY, ROUTES, safeNextPath } from "@/lib/routes";
import { ForbiddenView } from "./components/ForbiddenView";

interface ForbiddenPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: ForbiddenPageProps): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "forbidden.meta" });

  return buildPageMetadata({
    locale,
    path: ROUTES.forbidden,
    title: t("title"),
    description: t("description"),
    noIndex: true,
  });
}

/** Where middleware.ts sends a signed-out visitor who opened a protected route (`?next=` = that route). */
export default async function ForbiddenPage({ searchParams }: ForbiddenPageProps) {
  const next = safeNextPath((await searchParams)[NEXT_QUERY_KEY]);

  return <ForbiddenView next={next} />;
}
