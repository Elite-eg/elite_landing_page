import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Container } from "@/app/components/shared/Container";
import { ROUTES } from "@/lib/routes";
import { toAppLocale } from "@/lib/locale";
import { buildPageMetadata } from "@/lib/metadata";
import { SignOutButton } from "./components/SignOutButton";

interface ProfilePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.meta" });

  return buildPageMetadata({
    locale,
    path: ROUTES.account.profile,
    title: t("title"),
    description: t("description"),
    noIndex: true,
  });
}

/**
 * The signed-in customer's account, where sign-in and the free trial end. Only the sign-out for now (owner: the
 * rest, e.g. the Albiruni sub-domains, comes later).
 */
export default async function ProfilePage({ params }: ProfilePageProps) {
  const locale = toAppLocale((await params).locale);
  const t = await getTranslations({ locale, namespace: "profile.meta" });

  return (
    <Container className="flex justify-end py-10 sm:py-14">
      <h1 className="sr-only">{t("title")}</h1>
      <SignOutButton />
    </Container>
  );
}
