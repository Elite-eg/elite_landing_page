import { pageMetadata } from "@/lib/metadata";
import { NEXT_QUERY_KEY, ROUTES, safeNextPath } from "@/lib/routes";
import { ForbiddenView } from "./components/ForbiddenView";

interface ForbiddenPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = pageMetadata({ namespace: "forbidden.meta", path: ROUTES.forbidden, noIndex: true });

/** Where middleware.ts sends a signed-out visitor who opened a protected route (`?next=` = that route). */
export default async function ForbiddenPage({ searchParams }: ForbiddenPageProps) {
  const next = safeNextPath((await searchParams)[NEXT_QUERY_KEY]);

  return <ForbiddenView next={next} />;
}
