import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { pageMetadata } from "@/lib/metadata";
import { NEXT_QUERY_KEY, ROUTES, safeNextPath } from "@/lib/routes";
import { SignInCard } from "./components/SignInCard";

interface LoginPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = pageMetadata({ namespace: "login.meta", path: ROUTES.login, noIndex: true });

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const next = safeNextPath((await searchParams)[NEXT_QUERY_KEY]);

  return (
    <AuthSection>
      <SignInCard next={next} />
    </AuthSection>
  );
}
