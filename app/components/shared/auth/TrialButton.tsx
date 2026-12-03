"use client";

import { Button, type ButtonAsLinkProps } from "../Button";
import { useTrialHref } from "./useTrialHref";

export type TrialButtonProps = Omit<ButtonAsLinkProps, "href" | "external">;

/**
 * A `Button` that starts the free trial: the account for a signed-in customer, the sign-up otherwise (`useTrialHref`).
 * For server components; client components can pass `useTrialHref()` to `Button` themselves.
 */
export function TrialButton(props: TrialButtonProps) {
  return <Button {...props} href={useTrialHref()} />;
}
