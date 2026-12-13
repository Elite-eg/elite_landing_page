/**
 * Every project the site shows (client work and Albiruni) and which pages list it. Pages never keep their own
 * project data. Copy: `projects.list.<key>` (name, wordmark, projects page), `home.projects.items.<key>` (home card),
 * `caseStudies.<key>` (project page).
 *
 * Adding a project: an entry in PROJECTS (its path in `ROUTES.projects`, images in public/images), its copy in
 * `projects.list.<key>` (ar + en), then its key in the lists below where it should appear. Its page: a `caseStudy`
 * here, `caseStudies.<key>` copy and a route file rendering `<CaseStudyPage projectKey="<key>" />`.
 */
import type { IconType } from "react-icons";
import { FaWhatsapp } from "react-icons/fa6";
import {
  FiBarChart2,
  FiBriefcase,
  FiClipboard,
  FiCreditCard,
  FiFileText,
  FiGlobe,
  FiLayers,
  FiMap,
  FiMapPin,
  FiMonitor,
  FiShield,
  FiSmartphone,
  FiTool,
} from "react-icons/fi";
import { LuBot, LuBuilding2, LuCar } from "react-icons/lu";
import { ROUTES } from "./routes";
import type { LocalizedText } from "./locale";

/* ── Types ───────────────────────────────────────────────────────────────────────────────── */

export type ProjectKey = "bareeq" | "amanCar" | "arfa" | "tursa" | "imdad" | "albiruni";

export type AppLinkKind = "website" | "googlePlay" | "appStore";

/** A product's website or store listing. */
export interface AppLink {
  kind: AppLinkKind;
  href: string;
  /** Website logo (a path in /public); a website without one shows a globe. Stores always show their own mark. */
  logo?: string;
}

/** Projects page filter. Keys map to `projects.filter.categories.<key>`; order = pill order after "all". */
const PROJECT_CATEGORIES = ["mobile", "systems", "websites"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
export type ProjectFilterValue = ProjectCategory | "all";

/** Cover and project page colour: the client's brand colour where the design system has one, Albiruni orange, else midnight navy. */
export type ProjectTone = "bareeq" | "aman" | "tursa" | "imdad" | "midnight" | "brand";

/** Case study timeline; "current" = the ongoing phase. */
export type MilestoneStatus = "done" | "current";

/** The sections of a project page that come from data (copy in `caseStudies.<key>`, by the same keys). */
export interface CaseStudy {
  /** Hero tags: `hero.tags.<key>`; "live" carries the pulsing dot. */
  tags: readonly string[];
  /** Hero facts: `hero.facts.<key>.{value,label}`. */
  facts: readonly string[];
  /** What we built: `solution.interfaces.<key>.{title,text}`. */
  interfaces: readonly { key: string; icon: IconType }[];
  /** A path every record follows, in order: `solution.flow.title` + `solution.flow.steps.<key>`. */
  flow?: readonly string[];
  /** Technologies: `solution.tech.<key>`. */
  tech: readonly string[];
  /** Milestones: `result.timeline.<key>.{date,title,text}`. */
  timeline?: readonly { key: string; status: MilestoneStatus }[];
}

export interface Project {
  key: ProjectKey;
  /** The project's page (from `ROUTES`). */
  href: string;
  categories: readonly ProjectCategory[];
  tone: ProjectTone;
  images: {
    /** Under the cover colour and behind the case study hero. */
    photo?: string;
    logo?: string;
  };
  /** Public links only, in display order. */
  links: readonly AppLink[];
  /** Live site embedded on the project page, per locale. The site must allow framing (frame-ancestors). */
  preview?: LocalizedText;
  caseStudy?: CaseStudy;
}

/* ── Projects ────────────────────────────────────────────────────────────────────────────── */

const BAREEQ_LOGO = "/images/Bareeq.svg";
const TURSA_LOGO = "/images/tursa-logo.png";
const ARFA_LOGO = "/images/arfa-logo.png";
const IMDAD_LOGO = "/images/imdad-logo.svg";

export const PROJECTS = {
  bareeq: {
    key: "bareeq",
    href: ROUTES.projects.bareeq,
    categories: ["mobile", "systems", "websites"],
    tone: "bareeq",
    /** TBD: a clean photo (this 1200×400 banner has its slogan and logo baked in). */
    images: { photo: "/images/hero-bareeq.jpeg", logo: BAREEQ_LOGO },
    links: [
      { kind: "website", href: "https://bareeqx.com", logo: BAREEQ_LOGO },
      /** TBD: Bareeq X Google Play listing (not linked from bareeqx.com yet). */
      { kind: "googlePlay", href: "https://play.google.com/store/apps" },
      /** TBD: Bareeq X App Store listing (not linked from bareeqx.com yet). */
      { kind: "appStore", href: "https://apps.apple.com/" },
    ],
    preview: { ar: "https://bareeqx.com/ar", en: "https://bareeqx.com/en" },
    caseStudy: {
      tags: ["mobile", "web", "country", "live"],
      facts: ["duration", "interfaces", "stores"],
      interfaces: [
        { key: "website", icon: FiMonitor },
        { key: "customer", icon: FiSmartphone },
        { key: "agent", icon: FiMapPin },
        { key: "admin", icon: FiBarChart2 },
      ],
      tech: ["flutter", "nextjs", "tailwind", "laravel", "sql", "moyasar", "otp", "server"],
      timeline: [
        { key: "kickoff", status: "done" },
        { key: "launch", status: "done" },
        { key: "now", status: "current" },
      ],
    },
  },
  amanCar: {
    key: "amanCar",
    href: ROUTES.projects.amanCar,
    categories: ["systems"],
    tone: "aman",
    /** The live system's login screen (amancar.cloud); the dashboard itself is staff only. */
    images: { photo: "/images/hero-aman.jpeg" },
    /** A staff portal: no public link or live preview. */
    links: [],
    caseStudy: {
      tags: ["cloud", "web", "branches", "live"],
      facts: ["statuses", "permissions", "branches"],
      interfaces: [
        { key: "dashboard", icon: FiBarChart2 },
        { key: "workOrders", icon: FiClipboard },
        { key: "accounting", icon: FiCreditCard },
        { key: "customers", icon: LuCar },
        { key: "services", icon: FiTool },
        { key: "roles", icon: FiShield },
      ],
      flow: ["draft", "pendingPayment", "partiallyPaid", "readyToWork", "inProgress", "readyForDelivery", "closed"],
      tech: ["nextjs", "typescript", "tailwind", "redux", "i18n", "forms", "charts", "api"],
      /** TBD: dates taken from the dashboard's repository history, to confirm with the owner. */
      timeline: [
        { key: "kickoff", status: "done" },
        { key: "live", status: "done" },
        { key: "roles", status: "done" },
        { key: "next", status: "current" },
      ],
    },
  },
  arfa: {
    key: "arfa",
    href: ROUTES.projects.arfa,
    categories: ["websites"],
    tone: "midnight",
    /** From arfa-sa.com (hero background, site icon). */
    images: { photo: "/images/hero-arfa.jpeg", logo: ARFA_LOGO },
    links: [{ kind: "website", href: "https://arfa-sa.com", logo: ARFA_LOGO }],
    /** The site is in English only. */
    preview: { ar: "https://arfa-sa.com/", en: "https://arfa-sa.com/" },
    caseStudy: {
      tags: ["website", "assistant", "city", "live"],
      facts: ["departments", "projectTypes", "attachments"],
      interfaces: [
        { key: "website", icon: FiMonitor },
        { key: "quote", icon: FiFileText },
        { key: "assistant", icon: LuBot },
        { key: "whatsapp", icon: FaWhatsapp },
      ],
      tech: ["odoo", "responsive", "rfq", "assistant", "whatsapp"],
    },
  },
  tursa: {
    key: "tursa",
    href: ROUTES.projects.tursa,
    categories: ["websites"],
    tone: "tursa",
    /** From tursabest.sa (hero photo, site icon). */
    images: { photo: "/images/hero-tursa.jpeg", logo: TURSA_LOGO },
    links: [{ kind: "website", href: "https://www.tursabest.sa", logo: TURSA_LOGO }],
    /**
     * TBD: tursabest.sa's frame-ancestors allow elitemsr.com only, so the frame stays blank on localhost:5000 and the
     * Vercel preview until TURSA adds them (bareeqx.com lists both).
     */
    preview: { ar: "https://www.tursabest.sa/ar", en: "https://www.tursabest.sa/en" },
    caseStudy: {
      tags: ["website", "languages", "city", "live"],
      facts: ["languages", "services", "hubs"],
      interfaces: [
        { key: "website", icon: FiMonitor },
        { key: "quote", icon: FiFileText },
        { key: "markets", icon: FiMap },
        { key: "languages", icon: FiGlobe },
      ],
      tech: ["nextjs", "tailwind", "i18n", "rtl", "forms", "whatsapp"],
    },
  },
  imdad: {
    key: "imdad",
    href: ROUTES.projects.imdad,
    categories: ["websites"],
    tone: "imdad",
    /** From imdadconstgroup.com (hero photo, brand symbol). */
    images: { photo: "/images/hero-imdad.jpeg", logo: IMDAD_LOGO },
    links: [{ kind: "website", href: "https://imdadconstgroup.com/en", logo: IMDAD_LOGO }],
    /**
     * TBD: blank until the site deploys `feat/allow-elite-framing` (~/jazira: this site added to its frame-ancestors).
     * /ar opens English until Arabic is switched on in its CMS (site settings, `arabicEnabled`).
     */
    preview: { ar: "https://imdadconstgroup.com/ar", en: "https://imdadconstgroup.com/en" },
    caseStudy: {
      tags: ["website", "mep", "city", "live"],
      facts: ["steps", "materials", "systems"],
      interfaces: [
        { key: "website", icon: FiMonitor },
        { key: "quote", icon: FiFileText },
        { key: "catalog", icon: FiLayers },
        { key: "explorer", icon: LuBuilding2 },
        { key: "portfolio", icon: FiBriefcase },
        { key: "whatsapp", icon: FaWhatsapp },
      ],
      tech: ["nextjs", "responsive", "forms", "uploads", "seo", "whatsapp"],
    },
  },
  albiruni: {
    key: "albiruni",
    href: ROUTES.albiruni.platform,
    categories: ["mobile", "systems"],
    tone: "brand",
    /** Photo: the product stage from the /albiruni hero. */
    images: { photo: "/images/albiruni-cover.jpeg", logo: "/images/albiruni-mark.svg" },
    links: [
      /** TBD: final Albiruni store listings. */
      { kind: "appStore", href: "https://apps.apple.com/" },
      { kind: "googlePlay", href: "https://play.google.com/store/apps" },
    ],
  },
} as const satisfies Record<ProjectKey, Project>;

export const projectsFor = (keys: readonly ProjectKey[]): Project[] => keys.map((key) => PROJECTS[key]);

/** A link's host as people write it ("tursabest.sa"). */
export const siteHost = (href: string): string => new URL(href).hostname.replace(/^www\./, "");

/* ── Project pages ───────────────────────────────────────────────────────────────────────── */

/** The projects that have their own page (a `caseStudy`). */
export type CaseStudyKey = {
  [Key in ProjectKey]: (typeof PROJECTS)[Key] extends { caseStudy: CaseStudy } ? Key : never;
}[ProjectKey];

/** The tones project pages are drawn in (each needs a theme in the case study components). */
export type CaseStudyTone = (typeof PROJECTS)[CaseStudyKey]["tone"];

export interface CaseStudyProject extends Project {
  key: CaseStudyKey;
  tone: CaseStudyTone;
  caseStudy: CaseStudy;
}

export const caseStudyProject = (key: CaseStudyKey): CaseStudyProject => PROJECTS[key];

/* ── Where each project appears ──────────────────────────────────────────────────────────── */

/** Projects page, in display order. */
export const WORK_PROJECTS: readonly ProjectKey[] = ["bareeq", "amanCar", "arfa", "tursa", "imdad", "albiruni"];

/** Home stats figure ("projects we launched"): the projects page without Albiruni, until it launches. */
export const LAUNCHED_PROJECT_COUNT = WORK_PROJECTS.filter((key) => key !== "albiruni").length;

/** Projects page filter pills: "all", then the categories at least one listed project has (never an empty list). */
export const WORK_PROJECT_FILTERS: readonly ProjectFilterValue[] = [
  "all",
  ...PROJECT_CATEGORIES.filter((category) =>
    projectsFor(WORK_PROJECTS).some((project) => project.categories.includes(category))
  ),
];

/**
 * Home project cards, in display order (rows of three on large screens). `linkTo` sets the card's bottom row:
 * "public" lists the project's public links, "page" links its page (label `home.projects.items.<key>.link`).
 */
export const HOME_PROJECTS: readonly { key: ProjectKey; linkTo: "public" | "page" }[] = [
  { key: "bareeq", linkTo: "public" },
  { key: "amanCar", linkTo: "page" },
  { key: "arfa", linkTo: "public" },
  { key: "tursa", linkTo: "public" },
  { key: "imdad", linkTo: "public" },
  { key: "albiruni", linkTo: "page" },
];

/** Client wordmarks in the home hero ("From our projects:"). */
export const HOME_PROOF_PROJECTS: readonly ProjectKey[] = ["bareeq", "arfa", "amanCar", "tursa", "imdad"];
