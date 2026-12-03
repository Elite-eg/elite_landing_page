"use client";

import { useCallback, useMemo, useOptimistic, useTransition, type ReactNode } from "react";
import { useRouter } from "@/i18n/navigation";
import { solutionsSectorHref, type SectorKey } from "@/lib/sectors";
import { SolutionsSectorContext } from "../hooks/useSolutionsSector";

export interface SolutionsSectorProviderProps {
  /** From the URL (`?sector=`), parsed on the server. */
  sector: SectorKey;
  children: ReactNode;
}

/**
 * The sector lives in the URL so sector cards can open the page on it and a pick can be shared. A tab replaces the
 * URL without scrolling and shows the new sector at once (optimistic) while the page re-renders.
 */
export function SolutionsSectorProvider({ sector, children }: SolutionsSectorProviderProps) {
  const router = useRouter();
  const [, startTransition] = useTransition();
  const [optimisticSector, setOptimisticSector] = useOptimistic(sector);

  const setSector = useCallback(
    (next: SectorKey) => {
      startTransition(() => {
        setOptimisticSector(next);
        router.replace(solutionsSectorHref(next), { scroll: false });
      });
    },
    [router, setOptimisticSector]
  );

  const value = useMemo(() => ({ sector: optimisticSector, setSector }), [optimisticSector, setSector]);

  return <SolutionsSectorContext.Provider value={value}>{children}</SolutionsSectorContext.Provider>;
}
