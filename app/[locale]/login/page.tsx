import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { pageMetadata } from "@/lib/metadata";
import { NEXT_QUERY_KEY, ROUTES, safeNextPath } from "@/lib/routes";
import { SignInCard } from "./components/SignInCard";

interface LoginPageProps {
  params: Promise<{ locale: string }>;
  /** `?next=`: the protected page to open once signed in (from the forbidden page). */
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = pageMetadata({ namespace: "login.meta", path: ROUTES.login, noIndex: true });

/**
 * Customer sign-in (Figma v4 "P-04 · دخول البوابة"). The frame's own top bar (logo + WhatsApp help) is not applied:
 * the shared header and footer stay.
 */
export default async function LoginPage({ searchParams }: LoginPageProps) {
  const next = safeNextPath((await searchParams)[NEXT_QUERY_KEY]);

  return (
    <AuthSection>
      <SignInCard next={next} />
    </AuthSection>
  );
}
