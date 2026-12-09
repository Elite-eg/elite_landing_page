import type { IconType } from "react-icons";
import { FiShoppingBag, FiTool, FiTruck } from "react-icons/fi";
import type { PlanKey } from "@/lib/plans";
import type { SectorKey } from "@/lib/sectors";

/* ── Step 1: sector ─────────────────────────────────────────────────────────── */

export type { SectorKey };

export interface PricingSector {
  /** Name: `nav.sectorsItems.<key>`. */
  key: SectorKey;
  icon: IconType;
  /** Apps tuned for the sector (Figma). */
  appCount: number;
}

/** The first sector is chosen when the page opens. */
export const PRICING_SECTORS: readonly PricingSector[] = [
  { key: "distribution", icon: FiTruck, appCount: 12 },
  { key: "fieldSales", icon: FiShoppingBag, appCount: 9 },
  { key: "carService", icon: FiTool, appCount: 8 },
];

/* ── Billing and plans (lib/plans.ts, shared with the checkout) ─────────────── */

export {
  BILLING_CYCLES,
  DEFAULT_PLAN,
  PRICING_PLANS,
  YEARLY_DISCOUNT,
  isPricedPlan,
  planByKey,
  planMonthlyPrice,
  type BillingCycle,
  type PlanKey,
  type PricedPlanKey,
  type PricingPlan,
} from "@/lib/plans";

/* ── Step 3: apps ───────────────────────────────────────────────────────────── */

export type AlbiruniAppKey =
  | "attendance"
  | "maintenance"
  | "fleet"
  | "purchasing"
  | "expenses"
  | "reports"
  | "outlets"
  | "training";

/** Copy: `albiruniPricing.apps.items.<key>`. */
export const ALBIRUNI_APPS: readonly AlbiruniAppKey[] = [
  "attendance",
  "maintenance",
  "fleet",
  "purchasing",
  "expenses",
  "reports",
  "outlets",
  "training",
];

/** Apps already added when the page opens (Figma). */
export const DEFAULT_APPS: readonly AlbiruniAppKey[] = ["attendance", "fleet"];

/** The apps step: picking the Basic plan scrolls here. */
export const PRICING_APPS_ID = "apps";

/* ── Compare plans ──────────────────────────────────────────────────────────── */

/** "text" = `compare.rows.<row>.<plan>`, "check" = included, "none" = not included. */
export type CompareCellKind = "text" | "check" | "none";

interface CompareRow {
  /** Label: `albiruniPricing.compare.rows.<key>.label`. */
  key: "users" | "price" | "appCount" | "mobileWeb" | "customReports" | "support" | "privateHosting" | "api";
  cells: Record<PlanKey, CompareCellKind>;
}

interface CompareGroup {
  /** Group header row: `albiruniPricing.compare.groups.<title>`. The first group has none. */
  title?: "apps" | "reports" | "support";
  rows: readonly CompareRow[];
}

const ALL_TEXT = { basic: "text", business: "text", enterprise: "text" } as const;
const ALL_CHECK = { basic: "check", business: "check", enterprise: "check" } as const;

/** Columns follow PRICING_PLANS. */
export const COMPARE_GROUPS: readonly CompareGroup[] = [
  {
    rows: [
      { key: "users", cells: ALL_TEXT },
      { key: "price", cells: ALL_TEXT },
    ],
  },
  {
    title: "apps",
    rows: [
      { key: "appCount", cells: ALL_TEXT },
      { key: "mobileWeb", cells: ALL_CHECK },
    ],
  },
  {
    title: "reports",
    rows: [{ key: "customReports", cells: { basic: "none", business: "text", enterprise: "text" } }],
  },
  {
    title: "support",
    rows: [
      { key: "support", cells: ALL_TEXT },
      { key: "privateHosting", cells: { basic: "none", business: "none", enterprise: "check" } },
      { key: "api", cells: { basic: "none", business: "check", enterprise: "check" } },
    ],
  },
];

/* ── FAQ ────────────────────────────────────────────────────────────────────── */

/** Copy: `albiruniPricing.faq.items.<key>`. The first one opens with the page. */
export const PRICING_FAQ = ["currency", "trial", "onboarding", "security", "addApps"] as const;
