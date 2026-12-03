/**
 * Every project the site shows (client work and Albiruni) and which pages list it. Pages never keep their own
 * project data. Copy: `projects.list.<key>` (name, wordmark, projects page), `home.projects.items.<key>` (home card),
 * `caseStudies.<…>` (case study pages).
 *
 * Adding a project: an entry in PROJECTS (its path in `ROUTES.projects`, images in public/images), its copy in
 * `projects.list.<key>` (ar + en), then its key in the lists below where it should appear.
 */
import type { IconType } from "react-icons";
import { FiBarChart2, FiMapPin, FiMonitor, FiSmartphone } from "react-icons/fi";
import { ROUTES } from "./routes";
import type { LocalizedText } from "./locale";

/* ── Types ───────────────────────────────────────────────────────────────────────────────── */

export type ProjectKey = "bareeq" | "amanCar" | "arfa" | "tursa" | "albiruni";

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

/** Cover colour: the client's brand colour where the design system has one, Albiruni orange, else navy. */
export type ProjectTone = "bareeq" | "tursa" | "navy" | "midnight" | "brand";

/** Code-drawn screens on the projects page cover. */
export type ProjectMockup = "phones" | "dashboard";

/** Case study timeline; "current" = the ongoing phase. */
export type MilestoneStatus = "done" | "current";

/** The sections of a project page that come from data (copy in `caseStudies.<…>`, by the same keys). */
export interface CaseStudy {
  /** Hero tags: `hero.tags.<key>`. */
  tags: readonly string[];
  /** Hero facts: `hero.facts.<key>.{value,label}`. */
  facts: readonly string[];
  /** What we built: `solution.interfaces.<key>.{title,text}`. */
  interfaces: readonly { key: string; icon: IconType }[];
  /** Technologies: `solution.tech.<key>`. */
  tech: readonly string[];
  /** Milestones: `result.timeline.<key>.{date,title,text}`. */
  timeline: readonly { key: string; status: MilestoneStatus }[];
}

export interface Project {
  key: ProjectKey;
  /** The project's page (from `ROUTES`). TBD: the Aman Car, ARFA and TURSA pages aren't built yet. */
  href: string;
  categories: readonly ProjectCategory[];
  cover: {
    tone: ProjectTone;
    mockup: ProjectMockup;
  };
  images: {
    /** Under the cover colour and behind the case study hero. */
    photo?: string;
    logo?: string;
  };
  /** Public links only, in display order. */
  links: readonly AppLink[];
  /** Live site embedded on the project page, per locale. */
  preview?: LocalizedText;
  caseStudy?: CaseStudy;
}

/* ── Projects ────────────────────────────────────────────────────────────────────────────── */

const BAREEQ_LOGO = "/images/Bareeq.svg";
const TURSA_LOGO = "/images/tursa-logo.png";

export const PROJECTS = {
  bareeq: {
    key: "bareeq",
    href: ROUTES.projects.bareeq,
    categories: ["mobile", "systems", "websites"],
    cover: { tone: "bareeq", mockup: "phones" },
    /** TBD: a clean photo (this 1200×400 banner has its slogan and logo baked in). */
    images: { photo: "/images/hero-bareeq.jpeg", logo: BAREEQ_LOGO },
    links: [
      { kind: "website", href: "https://bareeqx.com", logo: BAREEQ_LOGO },
      /** TBD: Bareeq X Google Play listing (not linked from bareeqx.com yet). */
      { kind: "googlePlay", href: "https://play.google.com/store/apps" },
      /** TBD: Bareeq X App Store listing (not linked from bareeqx.com yet). */
      { kind: "appStore", href: "https://apps.apple.com/" },
    ],
    /** Needs bareeqx.com to allow framing (frame-ancestors). */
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
    cover: { tone: "navy", mockup: "dashboard" },
    /** TBD: photo from elitemsr.com. */
    images: {},
    links: [],
  },
  arfa: {
    key: "arfa",
    href: ROUTES.projects.arfa,
    categories: ["websites"],
    cover: { tone: "midnight", mockup: "dashboard" },
    /** TBD: photo from elitemsr.com. */
    images: {},
    links: [{ kind: "website", href: "https://arfa-sa.com" }],
  },
  tursa: {
    key: "tursa",
    href: ROUTES.projects.tursa,
    categories: ["websites"],
    cover: { tone: "tursa", mockup: "dashboard" },
    /** From tursabest.sa (hero photo, site icon). */
    images: { photo: "/images/hero-tursa.jpeg", logo: TURSA_LOGO },
    links: [{ kind: "website", href: "https://www.tursabest.sa", logo: TURSA_LOGO }],
  },
  albiruni: {
    key: "albiruni",
    href: ROUTES.albiruni.platform,
    categories: ["mobile", "systems"],
    cover: { tone: "brand", mockup: "dashboard" },
    /** TBD: a product photo for the cover. */
    images: { logo: "/images/albiruni-mark.svg" },
    links: [
      /** TBD: final Albiruni store listings. */
      { kind: "appStore", href: "https://apps.apple.com/" },
      { kind: "googlePlay", href: "https://play.google.com/store/apps" },
    ],
  },
} as const satisfies Record<ProjectKey, Project>;

export const projectsFor = (keys: readonly ProjectKey[]): Project[] => keys.map((key) => PROJECTS[key]);

/* ── Where each project appears ──────────────────────────────────────────────────────────── */

/** Projects page, in display order. Its count is also the home stats figure. */
export const WORK_PROJECTS: readonly ProjectKey[] = ["bareeq", "amanCar", "arfa", "tursa"];

/** Projects page filter pills: "all", then the categories at least one listed project has (never an empty list). */
export const WORK_PROJECT_FILTERS: readonly ProjectFilterValue[] = [
  "all",
  ...PROJECT_CATEGORIES.filter((category) =>
    projectsFor(WORK_PROJECTS).some((project) => project.categories.includes(category))
  ),
];

/**
 * Home project cards, in display order. `linkTo` sets the card's bottom row: "public" lists the project's public
 * links, "page" links its page (label `home.projects.items.<key>.link`).
 */
export const HOME_PROJECTS: readonly { key: ProjectKey; linkTo: "public" | "page" }[] = [
  { key: "bareeq", linkTo: "public" },
  { key: "amanCar", linkTo: "page" },
  { key: "tursa", linkTo: "public" },
  { key: "albiruni", linkTo: "page" },
];

/** Client wordmarks in the home hero ("From our projects:"). */
export const HOME_PROOF_PROJECTS: readonly ProjectKey[] = ["bareeq", "arfa", "amanCar", "tursa"];
