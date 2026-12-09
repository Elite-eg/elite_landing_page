import type { ReactNode } from "react";
import { Container } from "@/app/components/shared/Container";
import { AccountTabs } from "./components/AccountTabs";

/** A customer's own data: every account page renders per request, never cached. */
export const dynamic = "force-dynamic";

interface AccountLayoutProps {
  children: ReactNode;
}

/** Stays mounted between the account pages, so the tabs' indicator glides to the new page while it fades in. */
export default function AccountLayout({ children }: AccountLayoutProps) {
  return (
    <div className="bg-surface-alt pb-16 pt-8 sm:pb-24 sm:pt-12 print:bg-surface print:p-0">
      <Container className="flex max-w-[69rem] flex-col gap-8 sm:gap-10">
        <AccountTabs />
        {children}
      </Container>
    </div>
  );
}
