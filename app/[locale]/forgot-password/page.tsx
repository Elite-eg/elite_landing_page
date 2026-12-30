import { AuthSection } from "@/app/components/shared/auth/AuthSection";
import { pageMetadata } from "@/lib/metadata";
import { NEXT_QUERY_KEY, ROUTES, safeNextPath } from "@/lib/routes";
import { ForgotPasswordCard } from "./components/ForgotPasswordCard";

interface ForgotPasswordPageProps {
  params: Promise<{ locale: string }>;
  /** `?next=`: the page to open once the new password signs the customer in. */
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const generateMetadata = pageMetadata({
  namespace: "forgotPassword.meta",
  path: ROUTES.forgotPassword,
  noIndex: true,
});

/** Password reset, opened from the sign-in page. */
export default async function ForgotPasswordPage({ searchParams }: ForgotPasswordPageProps) {
  const next = safeNextPath((await searchParams)[NEXT_QUERY_KEY]);

  return (
    <AuthSection>
      <ForgotPasswordCard next={next} />
    </AuthSection>
  );
}
