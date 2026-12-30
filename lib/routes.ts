/**
 * Every internal path of the site and everything tied to it, in one place:
 *   1. ROUTES       every route (path + isProtected), and its plain paths (the only place one is written)
 *   2. Access       the protected routes (getProtectedRoutes, guarded by middleware.ts), the forbidden page, `?next=`
 *   3. Visitor      links that depend on whether the visitor is signed in (free trial)
 *   4. Navigation   header, mega menu, account menu, footer and legal link lists
 *   5. Anchors      in-page targets other pages link to
 * Pages marked TBD are not built yet (they fall through to not-found).
 */

import type { IconType } from "react-icons";
import { FiBookOpen, FiFileText, FiGlobe, FiGrid, FiLogIn, FiPlayCircle } from "react-icons/fi";
import { LuFileDown } from "react-icons/lu";

/* ── 1. Paths ─────────────────────────────────────────────────────────── */

/** One route: its path, and whether only a signed-in customer may open it (guarded by middleware.ts). */
interface RouteDefinition<Path extends string = string> {
  readonly path: Path;
  readonly isProtected: boolean;
}

/** Declares a route. Public unless `isProtected: true` (that exact path only, not the paths under it). */
const route = <Path extends string>(path: Path, { isProtected = false } = {}): RouteDefinition<Path> => ({
  path,
  isProtected,
});

interface RouteTree {
  readonly [key: string]: RouteDefinition | RouteTree;
}

/** The same tree with each definition replaced by its path: `ROUTES.account.profile` is "/profile". */
type RoutePaths<Tree> = {
  readonly [Key in keyof Tree]: Tree[Key] extends RouteDefinition<infer Path> ? Path : RoutePaths<Tree[Key]>;
};

const isRouteDefinition = (node: RouteDefinition | RouteTree): node is RouteDefinition =>
  typeof node.path === "string" && typeof node.isProtected === "boolean";

/** Every route of the site. Add a page here, with `isProtected: true` when it needs a signed-in customer. */
const ROUTE_TREE = {
  home: route("/home"),
  about: route("/about"),
  jobs: route("/jobs"),
  bookSession: route("/book-session"),
  contact: route("/contact"),
  projectRequest: route("/project-request"),
  partners: route("/partners"),
  agents: route("/agents"),
  community: route("/community"),
  login: route("/login"),
  forgotPassword: route("/forgot-password"),
  /** Free trial sign-up. Open to everyone; free-trial links lead here only when signed out (`trialHref`). */
  register: route("/register"),
  /** Shown to a signed-out visitor who opened a protected route (middleware), with `?next=` (`forbiddenHref`). */
  forbidden: route("/forbidden"),
  account: {
    profile: route("/profile", { isProtected: true }),
    /** `?status=<InvoiceStatus>&page=` opens the list filtered (`invoicesHref` in lib/invoices.ts). */
    invoices: route("/profile/invoices", { isProtected: true }),
    /** One invoice: `invoicePath(number)` in lib/invoices.ts. */
    invoice: route("/profile/invoices/[number]", { isProtected: true }),
    /** The customer's Albiruni systems, each on its own sub-domain. */
    subDomains: route("/profile/sub-domains", { isProtected: true }),
  },
  /** Albiruni subscription for a signed-in customer. */
  checkout: {
    /** Plan → company details → payment → confirmation; `?plan=&billing=` preselect the plan step. */
    subscription: route("/checkout", { isProtected: true }),
    /** The Enterprise plan's last step: request a quote. */
    quote: route("/checkout/quote", { isProtected: true }),
  },
  /** Solutions by sector; `?sector=<key>` opens a sector's workday (`solutionsSectorHref` in lib/sectors.ts). */
  solutions: route("/solutions"),
  projects: {
    all: route("/projects"),
    bareeq: route("/projects/bareeq-x"),
    amanCar: route("/projects/aman-car"),
    arfa: route("/projects/arfa"),
    tursa: route("/projects/tursa"),
    imdad: route("/projects/imdad"),
  },
  albiruni: {
    platform: route("/albiruni"),
    pricing: route("/albiruni/pricing"),
    addons: route("/albiruni/add-ons"),
    /** Where the checkout returns the customer after buying an add-on, with `?order=<order number>`. */
    addonPurchaseComplete: route("/albiruni/add-ons/purchase-complete"),
    myPurchases: route("/albiruni/add-ons/my-purchases"),
  },
  learn: {
    collections: route("/learn/collections-guide"),
    eInvoicing: route("/learn/e-invoicing-guide"),
    /** Guide "How to build a service app in Saudi Arabia". */
    serviceAppGuide: route("/learn/service-app-guide"),
    videos: route("/learn/videos"),
    knowledgeBase: route("/learn/knowledge-base"),
    articles: route("/learn/articles"),
  },
  developers: {
    register: route("/developers/register"),
    downloads: route("/developers/downloads"),
    installation: route("/developers/installation-guide"),
    apiDocs: route("/developers/add-on-api"),
  },
  legal: {
    privacy: route("/privacy"),
    terms: route("/terms"),
    cookies: route("/cookie-settings"),
    sla: route("/sla"),
    refund: route("/refund-policy"),
  },
} as const satisfies RouteTree;

function toPaths<Tree extends RouteTree>(tree: Tree): RoutePaths<Tree> {
  // Object.fromEntries can't keep the key-by-key types; RoutePaths describes the result.
  return Object.fromEntries(
    Object.entries(tree).map(([key, node]) => [key, isRouteDefinition(node) ? node.path : toPaths(node)])
  ) as RoutePaths<Tree>;
}

/** Every route's path, as plain strings: `href={ROUTES.contact}`. */
export const ROUTES = toPaths(ROUTE_TREE);

/* ── 2. Access ────────────────────────────────────────────────────────── */

const flattenRoutes = (tree: RouteTree): RouteDefinition[] =>
  Object.values(tree).flatMap((node) => (isRouteDefinition(node) ? [node] : flattenRoutes(node)));

/** The paths of every route declared `isProtected: true`. middleware.ts sends a signed-out visitor away from them. */
export function getProtectedRoutes(): string[] {
  return flattenRoutes(ROUTE_TREE)
    .filter((definition) => definition.isProtected)
    .map((definition) => definition.path);
}

const PROTECTED_PATHS: readonly string[] = getProtectedRoutes();

/** A dynamic route's `[param]` segment, which stands for any one segment. */
const DYNAMIC_SEGMENT = /^\[[^\]/]+\]$/;

function matchesRoute(routePath: string, path: string): boolean {
  const expected = routePath.split("/");
  const actual = path.split("/");
  return (
    expected.length === actual.length &&
    expected.every((segment, index) => (DYNAMIC_SEGMENT.test(segment) ? actual[index] !== "" : segment === actual[index]))
  );
}

/**
 * A path without its locale ("/profile/invoices") is one of the protected routes: exact match, no prefixes, except
 * that a `[param]` segment matches any one segment ("/profile/invoices/[number]" covers "/profile/invoices/INV-1").
 */
export const isProtectedPath = (path: string): boolean => PROTECTED_PATHS.some((routePath) => matchesRoute(routePath, path));

/** Query key carrying where the visitor was going: protected route → forbidden page → sign-in → back there. */
export const NEXT_QUERY_KEY = "next";

/** A `next` value, only when it is a path on this site (never another site: "//evil.com", "https://…", "/\\evil"). */
export function safeNextPath(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return undefined;
  }
  return value;
}

const withNext = (path: string, next?: string) =>
  next ? `${path}?${new URLSearchParams({ [NEXT_QUERY_KEY]: next })}` : path;

/** The sign-in page, opening `next` (a path without its locale) once signed in. */
export const loginHref = (next?: string): string => withNext(ROUTES.login, next);

/** The password reset page, which signs the customer in too: `next` as for `loginHref`. */
export const forgotPasswordHref = (next?: string): string => withNext(ROUTES.forgotPassword, next);

/** The forbidden page, remembering the protected path the visitor asked for. */
export const forbiddenHref = (next: string): string => withNext(ROUTES.forbidden, next);

/* ── 3. Links that depend on the visitor ──────────────────────────────── */

/**
 * Where a free-trial link leads: the account when signed in, else the sign-up (with the pricing page's `query`).
 * Components use `useTrialHref`. The sign-in page's "Don't have an account?" link always opens the sign-up: a
 * signed-in customer may register another account.
 */
export function trialHref(isSignedIn: boolean, query?: string): string {
  if (isSignedIn) return ROUTES.account.profile;
  return query ? `${ROUTES.register}?${query}` : ROUTES.register;
}

/**
 * A link from a data list (header menu, footer, home cards) as this visitor should get it: the free-trial entry
 * (`ROUTES.register`) follows `trialHref`; any other link is unchanged (`AccountAwareLink`).
 */
export const listHref = (href: string, isSignedIn: boolean): string =>
  href === ROUTES.register ? trialHref(isSignedIn) : href;

/* ── 4. Navigation ────────────────────────────────────────────────────── */

export interface NavItem {
  /** Key inside the "nav" messages namespace (dot paths allowed, e.g. "learnItems.videos"). */
  labelKey: string;
  href: string;
  external?: boolean;
  /** Optional secondary line (mega menu, learning library tiles), key inside "nav". */
  descriptionKey?: string;
  /** Optional icon (header top bar links, account menu, learning library tiles). */
  icon?: IconType;
}

export interface MegaMenuSection {
  /** Small heading above the column, key inside "nav". */
  titleKey: string;
  items: readonly NavItem[];
  /** Trailing "see all" link. */
  moreLink?: NavItem;
}

export interface MegaMenuPromo {
  titleKey: string;
  textKey: string;
  cta: NavItem;
}

export interface MegaMenu {
  sections: readonly MegaMenuSection[];
  promo: MegaMenuPromo;
}

export type HeaderNavEntry =
  | ({ type: "link" } & NavItem)
  | { type: "mega"; labelKey: string; menu: MegaMenu };

const ALBIRUNI_NAV_ITEMS: readonly NavItem[] = [
  { labelKey: "albiruniSystem", descriptionKey: "productsDescriptions.albiruni", href: ROUTES.albiruni.platform },
  { labelKey: "pricing", descriptionKey: "productsDescriptions.pricing", href: ROUTES.albiruni.pricing },
  { labelKey: "addonsStore", descriptionKey: "productsDescriptions.addons", href: ROUTES.albiruni.addons },
];

/**
 * The learning library: the footer group, and the "More from the learning library" tiles on the learn pages
 * (icon + description). Descriptions in `nav.learnDescriptions`.
 */
export const LEARN_NAV_ITEMS: readonly NavItem[] = [
  {
    labelKey: "learnItems.collections",
    descriptionKey: "learnDescriptions.collections",
    href: ROUTES.learn.collections,
    icon: LuFileDown,
  },
  {
    labelKey: "learnItems.eInvoicing",
    descriptionKey: "learnDescriptions.eInvoicing",
    href: ROUTES.learn.eInvoicing,
    icon: LuFileDown,
  },
  {
    labelKey: "learnItems.serviceAppGuide",
    descriptionKey: "learnDescriptions.serviceAppGuide",
    href: ROUTES.learn.serviceAppGuide,
    icon: LuFileDown,
  },
  { labelKey: "learnItems.videos", descriptionKey: "learnDescriptions.videos", href: ROUTES.learn.videos, icon: FiPlayCircle },
  {
    labelKey: "learnItems.knowledgeBase",
    descriptionKey: "learnDescriptions.knowledgeBase",
    href: ROUTES.learn.knowledgeBase,
    icon: FiBookOpen,
  },
  { labelKey: "learnItems.articles", descriptionKey: "learnDescriptions.articles", href: ROUTES.learn.articles, icon: FiFileText },
];

const PROJECTS_NAV_ITEMS: readonly NavItem[] = [
  { labelKey: "projectsItems.bareeq", descriptionKey: "projectsDescriptions.bareeq", href: ROUTES.projects.bareeq },
  { labelKey: "projectsItems.amanCar", descriptionKey: "projectsDescriptions.amanCar", href: ROUTES.projects.amanCar },
  { labelKey: "projectsItems.arfa", descriptionKey: "projectsDescriptions.arfa", href: ROUTES.projects.arfa },
];

const PRODUCTS_MEGA_MENU: MegaMenu = {
  sections: [
    { titleKey: "megaMenu.ourProducts", items: ALBIRUNI_NAV_ITEMS },
    {
      titleKey: "megaMenu.projects",
      items: PROJECTS_NAV_ITEMS,
      moreLink: { labelKey: "megaMenu.allProjects", href: ROUTES.projects.all },
    },
  ],
  promo: {
    titleKey: "megaMenu.productsPromo.title",
    textKey: "megaMenu.productsPromo.text",
    cta: { labelKey: "megaMenu.productsPromo.cta", href: ROUTES.register },
  },
};

/** Main header navigation (desktop bar + mobile drawer), in display order. */
export const NAV_LINKS: readonly HeaderNavEntry[] = [
  { type: "link", labelKey: "home", href: ROUTES.home },
  { type: "link", labelKey: "solutions", href: ROUTES.solutions },
  { type: "mega", labelKey: "productsDropdown", menu: PRODUCTS_MEGA_MENU },
  { type: "link", labelKey: "agents", href: ROUTES.agents },
  { type: "link", labelKey: "about", href: ROUTES.about },
];

export const HEADER_CTA: NavItem = { labelKey: "bookDiagnosticCta", href: ROUTES.bookSession };

export const HEADER_UTILITY_LINKS: readonly NavItem[] = [
  { labelKey: "community", href: ROUTES.community },
  { labelKey: "jobs", href: ROUTES.jobs },
  { labelKey: "contact", href: ROUTES.contact },
];

/** Header account links for a signed-out visitor. */
export const HEADER_GUEST_LINKS: readonly NavItem[] = [{ labelKey: "login", href: ROUTES.login, icon: FiLogIn }];

/**
 * The signed-in customer's account pages, in display order: the header account menu ("Sign out" follows) and the
 * account pages' tabs. Every entry is a protected route.
 */
export const ACCOUNT_MENU_LINKS: readonly (NavItem & { icon: IconType })[] = [
  { labelKey: "accountMenu.overview", href: ROUTES.account.profile, icon: FiGrid },
  { labelKey: "accountMenu.invoices", href: ROUTES.account.invoices, icon: FiFileText },
  { labelKey: "accountMenu.subDomains", href: ROUTES.account.subDomains, icon: FiGlobe },
];

export interface FooterNavGroup {
  /** Key inside "nav.groups". */
  key: "albiruni" | "learn" | "developers" | "company";
  items: readonly NavItem[];
}

export const FOOTER_NAV_GROUPS: readonly FooterNavGroup[] = [
  {
    key: "albiruni",
    items: [
      { labelKey: "albiruniItems.platform", href: ROUTES.albiruni.platform },
      { labelKey: "albiruniItems.pricing", href: ROUTES.albiruni.pricing },
      { labelKey: "albiruniItems.addons", href: ROUTES.albiruni.addons },
      { labelKey: "albiruniItems.trial", href: ROUTES.register },
    ],
  },
  { key: "learn", items: LEARN_NAV_ITEMS },
  // TBD: the developers group, hidden until its pages are built.
  // {
  //   key: "developers",
  //   items: [
  //     { labelKey: "developersItems.register", href: ROUTES.developers.register },
  //     { labelKey: "developersItems.downloads", href: ROUTES.developers.downloads },
  //     { labelKey: "developersItems.installation", href: ROUTES.developers.installation },
  //     { labelKey: "developersItems.apiDocs", href: ROUTES.developers.apiDocs },
  //   ],
  // },
  {
    key: "company",
    items: [
      { labelKey: "companyItems.about", href: ROUTES.about },
      { labelKey: "companyItems.ourWork", href: ROUTES.projects.all },
      { labelKey: "companyItems.partners", href: ROUTES.partners },
      { labelKey: "companyItems.agents", href: ROUTES.agents },
      { labelKey: "community", href: ROUTES.community },
      { labelKey: "jobs", href: ROUTES.jobs },
      { labelKey: "contact", href: ROUTES.contact },
    ],
  },
];

export const LEGAL_NAV_ITEMS: readonly NavItem[] = [
  { labelKey: "legalItems.privacy", href: ROUTES.legal.privacy },
  { labelKey: "legalItems.terms", href: ROUTES.legal.terms },
  { labelKey: "legalItems.cookies", href: ROUTES.legal.cookies },
  { labelKey: "legalItems.sla", href: ROUTES.legal.sla },
  { labelKey: "legalItems.refund", href: ROUTES.legal.refund },
];

/* ── 5. Anchors ───────────────────────────────────────────────────────── */

/** Anchor of the open positions list on the jobs page (id set in OpenPositionsSection). */
export const JOBS_OPEN_POSITIONS_ID = "open-positions";
export const JOBS_OPEN_POSITIONS_HREF = `${ROUTES.jobs}#${JOBS_OPEN_POSITIONS_ID}`;
