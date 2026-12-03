import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { NEXT_QUERY_KEY, ROUTES, safeNextPath } from "@/lib/routes";
import { SignInCard } from "./components/SignInCard";

interface LoginPageProps {
  params: Promise<{ locale: string }>;
  /** `?next=`: the protected page to open once signed in (from the forbidden page). */
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export async function generateMetadata({ params }: LoginPageProps): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "login.meta" });

  return buildPageMetadata({
    locale,
    path: ROUTES.login,
    title: t("title"),
    description: t("description"),
    noIndex: true,
  });
}

/**
 * Customer sign-in to Albiruni (Figma v4 "P-04 · دخول البوابة", node 155:2487 in the copy). Header "Sign in" and the
 * community members-only popup lead here; a successful sign-in opens `?next=` (a same-site path) or the account. The
 * Figma frame's own top bar (logo + WhatsApp help) is not applied: the shared header and footer stay.
 */
export default async function LoginPage({ searchParams }: LoginPageProps) {
  const next = safeNextPath((await searchParams)[NEXT_QUERY_KEY]);

  return (
    <AuthSection>
      <SignInCard next={next} />
    </AuthSection>
  );
}
