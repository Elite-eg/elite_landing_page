import type { IconType } from "react-icons";
import {
  FiBox,
  FiCalendar,
  FiCheckSquare,
  FiClock,
  FiDollarSign,
  FiHexagon,
  FiLayers,
  FiMapPin,
  FiMonitor,
  FiPenTool,
  FiShoppingCart,
  FiSmartphone,
  FiTool,
  FiTrendingUp,
  FiTruck,
} from "react-icons/fi";
import {
  LuBot,
  LuBuilding2,
  LuCalculator,
  LuCar,
  LuChartColumn,
  LuFileDown,
  LuLightbulb,
  LuSparkles,
  LuSquareKanban,
  LuStore,
  LuWallet,
} from "react-icons/lu";
import { ROUTES } from "@/lib/routes";

/*
 * Keys, icons and links only: the copy lives under `home.*`. Icons: Feather where it has the Figma's Lucide glyph,
 * Lucide where Feather has none.
 */

/* ── Hero ────────────────────────────────────────────────────────────────────────────────── */

export interface HeroPath {
  /** Copy: `home.hero.paths.<key>`. */
  key: "company" | "appIdea";
  icon: IconType;
  href: string;
  featured?: boolean;
}

export const HERO_PATHS: readonly HeroPath[] = [
  { key: "company", icon: LuBuilding2, href: ROUTES.register, featured: true },
  { key: "appIdea", icon: LuLightbulb, href: ROUTES.projectRequest },
];

/* ── Team ────────────────────────────────────────────────────────────────────────────────── */

export type TeamPanelTone = "light" | "dark";

export interface TeamPanel {
  /** Copy: `home.team.panels.<key>` (title, description, points.<point>.{title,description}). */
  key: "operations" | "developers";
  tone: TeamPanelTone;
  points: readonly { key: string; icon: IconType }[];
}

export const TEAM_PANELS: readonly TeamPanel[] = [
  {
    key: "operations",
    tone: "light",
    points: [
      { key: "finance", icon: FiDollarSign },
      { key: "procurement", icon: FiShoppingCart },
      { key: "fieldOps", icon: FiTruck },
    ],
  },
  {
    key: "developers",
    tone: "dark",
    points: [
      { key: "mobile", icon: FiSmartphone },
      { key: "web", icon: FiMonitor },
      { key: "ai", icon: LuSparkles },
    ],
  },
];

export const TEAM_JOIN_ICON: IconType = FiTrendingUp;

/* ── Problems → solutions ────────────────────────────────────────────────────────────────── */

/** Where an Albiruni feature runs: the mobile app or the web dashboard. */
export type AppSurface = "mobile" | "web";

export const APP_SURFACES: readonly AppSurface[] = ["mobile", "web"];

export interface PainPoint {
  /** Copy: `home.pains.items.<key>` (problem, solution, area). */
  key: "sales" | "collection" | "warehouse" | "attendance" | "approvals" | "reports";
  icon: IconType;
  surfaces: readonly AppSurface[];
}

export const PAIN_POINTS: readonly PainPoint[] = [
  { key: "sales", icon: FiMapPin, surfaces: ["mobile", "web"] },
  { key: "collection", icon: LuWallet, surfaces: ["mobile", "web"] },
  { key: "warehouse", icon: FiHexagon, surfaces: ["mobile", "web"] },
  { key: "attendance", icon: FiClock, surfaces: ["mobile", "web"] },
  { key: "approvals", icon: FiCheckSquare, surfaces: ["mobile"] },
  { key: "reports", icon: LuChartColumn, surfaces: ["web"] },
];

/* ── Services ────────────────────────────────────────────────────────────────────────────── */

export interface HomeService {
  /** Copy: `home.services.items.<key>`. */
  key: "consulting" | "web" | "mobile" | "erp" | "ai" | "uiux" | "data";
  icon: IconType;
}

/** Their count feeds the stats strip. */
export const HOME_SERVICES: readonly HomeService[] = [
  { key: "consulting", icon: FiLayers },
  { key: "web", icon: FiMonitor },
  { key: "mobile", icon: FiSmartphone },
  { key: "erp", icon: FiBox },
  { key: "ai", icon: LuBot },
  { key: "uiux", icon: FiPenTool },
  { key: "data", icon: LuChartColumn },
];

export const SERVICES_FIRST_ROW = 4;

/* ── Albiruni apps ───────────────────────────────────────────────────────────────────────── */

/** Labels: `home.apps.filters.<key>`. */
const APP_CATEGORIES = ["sales", "operations", "team", "finance"] as const;
type AppCategory = (typeof APP_CATEGORIES)[number];
export type AppFilter = AppCategory | "all";
export const APP_FILTERS: readonly AppFilter[] = ["all", ...APP_CATEGORIES];

export interface PlatformApp {
  /** Copy: `home.apps.items.<key>` (name, description). */
  key: string;
  icon: IconType;
  /** TBD: the Figma doesn't say which apps each filter shows; this grouping is a proposal. */
  category: AppCategory;
}

export const PLATFORM_APPS: readonly PlatformApp[] = [
  { key: "sales", icon: FiTruck, category: "sales" },
  { key: "attendance", icon: FiClock, category: "team" },
  { key: "projects", icon: LuSquareKanban, category: "team" },
  { key: "maintenance", icon: FiTool, category: "operations" },
  { key: "warehouse", icon: FiBox, category: "operations" },
  { key: "delivery", icon: FiMapPin, category: "sales" },
  { key: "expenses", icon: LuWallet, category: "finance" },
  { key: "outlets", icon: LuStore, category: "sales" },
  { key: "fleet", icon: LuCar, category: "operations" },
  { key: "purchasing", icon: FiShoppingCart, category: "operations" },
  { key: "approvals", icon: FiCheckSquare, category: "team" },
  { key: "reports", icon: LuChartColumn, category: "finance" },
];

/** Apps named in the "+N more apps" line (names: `home.apps.moreItems.<key>`; N = this list's length). */
export const MORE_PLATFORM_APPS = ["assets", "training", "internalComms", "forms", "incentives", "selfService"] as const;

/* ── Next steps (free offers) ────────────────────────────────────────────────────────────── */

export interface NextStep {
  /** Copy: `home.nextSteps.items.<key>` (badge, title, description, action). */
  key: string;
  icon: IconType;
  href: string;
  featured?: boolean;
}

export const NEXT_STEPS: readonly NextStep[] = [
  { key: "projectRequest", icon: LuCalculator, href: ROUTES.projectRequest, featured: true },
  { key: "diagnosticSession", icon: FiCalendar, href: ROUTES.bookSession },
  { key: "trial", icon: FiTrendingUp, href: ROUTES.register },
  { key: "serviceAppGuide", icon: LuFileDown, href: ROUTES.learn.serviceAppGuide },
  { key: "collectionsGuide", icon: LuFileDown, href: ROUTES.learn.collections },
  { key: "eInvoicingGuide", icon: LuFileDown, href: ROUTES.learn.eInvoicing },
];

/* ── Process ─────────────────────────────────────────────────────────────────────────────── */

/** Copy: `home.process.steps.<key>`. */
export const PROCESS_STEPS = ["diagnosis", "design", "build", "operate"] as const;

/* ── Pricing teaser ──────────────────────────────────────────────────────────────────────── */

/** Copy: `home.pricing.plans.<plan>.features.<key>`. */
export const TEASER_PLAN_FEATURES = {
  basic: ["apps", "platforms", "support"],
  business: ["sectorApps", "expert", "prioritySupport"],
  enterprise: ["integrations", "hosting", "accountManager"],
} as const;

/* ── Stats strip ─────────────────────────────────────────────────────────────────────────── */

/** Labels: `home.stats.items.<key>`; values are computed in StatsStrip. */
export const HOME_STATS = ["founded", "services", "projects", "codeOwnership"] as const;
export type HomeStatKey = (typeof HOME_STATS)[number];
