import { getTranslations } from "next-intl/server";
import { Container } from "@/app/components/shared/Container";
import { ROUTES } from "@/lib/routes";
import { toAppLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/metadata";
import { SignOutButton } from "./components/SignOutButton";

interface ProfilePageProps {
  params: Promise<{ locale: string }>;
}

export const generateMetadata = pageMetadata({ namespace: "profile.meta", path: ROUTES.account.profile, noIndex: true });

/** TBD (owner): the rest of the account, e.g. the Albiruni sub-domains. Only the sign-out for now. */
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
