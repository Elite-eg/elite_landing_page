import type { ReactNode } from "react";
import { Container } from "../Container";

export interface AuthSectionProps {
  children: ReactNode;
}

/** Grey page band of the account pages (sign-in, free trial): the cards sit centred in it. */
export function AuthSection({ children }: AuthSectionProps) {
  return (
    <section className="min-h-[70vh] bg-surface-alt pb-16 pt-8 sm:pb-24 sm:pt-10">
      <Container>{children}</Container>
    </section>
  );
}
