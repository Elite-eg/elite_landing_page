import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { ROUTES } from "@/lib/constants";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { SignInCard } from "./components/SignInCard";

interface LoginPageProps {
  params: Promise<{ locale: string }>;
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
 * community members-only popup lead here; a successful sign-in opens the account (`ROUTES.profile`). The Figma
 * frame's own top bar (logo + WhatsApp help) is not applied: the shared header and footer stay.
 */
export default function LoginPage() {
  return (
    <AuthSection>
      <SignInCard />
    </AuthSection>
  );
}
