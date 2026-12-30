import type { LocalizedText } from "./locale";
import { ROUTES } from "./routes";

/** Sectors Albiruni ships ready templates for, in display order. Names: `nav.sectorsItems.<key>`. */
export const SECTOR_KEYS = ["distribution", "fieldSales", "carService"] as const;
export type SectorKey = (typeof SECTOR_KEYS)[number];

const DEFAULT_SECTOR: SectorKey = "distribution";

export const SECTOR_QUERY_KEY = "sector";

export const isSectorKey = (value: unknown): value is SectorKey => SECTOR_KEYS.includes(value as SectorKey);

/** The sector named in a URL query value; the default one when missing or unknown. */
export const parseSector = (value: string | null | undefined): SectorKey => (isSectorKey(value) ? value : DEFAULT_SECTOR);

/** A sector the portal API knows (sign-up). Its list is managed in the admin panel and differs from `SECTOR_KEYS`. */
export interface ApiSector {
  key: string;
  name: LocalizedText;
}

export const solutionsSectorHref = (sector: SectorKey) => `${ROUTES.solutions}?${SECTOR_QUERY_KEY}=${sector}`;
