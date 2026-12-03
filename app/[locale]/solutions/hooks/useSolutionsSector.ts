"use client";

import { createContext, useContext } from "react";
import type { SectorKey } from "@/lib/sectors";

interface SolutionsSector {
  sector: SectorKey;
  setSector: (sector: SectorKey) => void;
}

export const SolutionsSectorContext = createContext<SolutionsSector | null>(null);

export function useSolutionsSector(): SolutionsSector {
  const value = useContext(SolutionsSectorContext);
  if (!value) throw new Error("useSolutionsSector must be used inside <SolutionsSectorProvider>");
  return value;
}
