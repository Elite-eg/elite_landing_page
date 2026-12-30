"use client";

import { useGetAccountQuery } from "@/app/services/account/accountApi";
import { useSession } from "@/app/store/useSession";

/** The customer's profile, shared by the blocks that show it (one request). Skipped after signing out. */
export function useAccount() {
  const { isSignedIn } = useSession();
  return useGetAccountQuery(undefined, { skip: !isSignedIn });
}
