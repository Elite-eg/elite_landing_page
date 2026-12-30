/** The customer portal API, on the main domain only. */
const PORTAL = "/api/v1/portal";

/**
 * Every backend endpoint, relative to the API base URL (`NEXT_PUBLIC_API_URL`, see ApiService).
 * TBD: the paths outside `PORTAL` are placeholders until their backend contract is confirmed; change them here only.
 */
export const API_ENDPOINTS = {
  auth: {
    register: `${PORTAL}/auth/register`,
    login: `${PORTAL}/auth/login`,
    verifyOtp: `${PORTAL}/auth/verify-otp`,
    resendOtp: `${PORTAL}/auth/resend-otp`,
    forgotPassword: `${PORTAL}/auth/forgot-password`,
    resetPassword: `${PORTAL}/auth/reset-password`,
    logout: `${PORTAL}/auth/logout`,
  },
  sectors: `${PORTAL}/sectors`,
  subdomainCheck: `${PORTAL}/subdomains/check`,
  plugins: `${PORTAL}/plugins`,
  /** The signed-in customer's systems (need the session). */
  tenants: {
    /** GET: the systems. POST: starts the free trial. */
    list: `${PORTAL}/tenants`,
    status: (id: string) => `${PORTAL}/tenants/${encodeURIComponent(id)}/status`,
    open: (id: string) => `${PORTAL}/tenants/${encodeURIComponent(id)}/open`,
  },
  addons: {
    /** Store list: search, filters and page as query params. */
    list: "/addons",
    details: (slug: string) => `/addons/${encodeURIComponent(slug)}`,
    /** The signed-in customer's orders (needs the session). */
    purchases: "/addons/purchases",
    purchase: (orderNumber: string) => `/addons/purchases/${encodeURIComponent(orderNumber)}`,
    download: (orderNumber: string) => `/addons/purchases/${encodeURIComponent(orderNumber)}/download`,
  },
  /** The signed-in customer's account pages (need the session). */
  account: {
    profile: "/account",
    subDomains: "/account/sub-domains",
    invoices: "/account/invoices",
    invoice: (invoiceNumber: string) => `/account/invoices/${encodeURIComponent(invoiceNumber)}`,
  },
  /** Albiruni subscription checkout (needs the session). */
  subscriptions: {
    orders: "/subscriptions/orders",
    /** Multipart: the bank transfer receipt of an order. */
    receipt: (orderNumber: string) => `/subscriptions/orders/${encodeURIComponent(orderNumber)}/receipt`,
    quote: "/subscriptions/quote",
  },
  contactRequest: "/contact/request",
  /** Multipart: the answers plus an optional attachment. */
  projectRequest: "/projects/request",
  bookSession: "/sessions/book",
  jobApplication: "/jobs/apply",
  agencyApplication: "/agents/apply",
  partnerApplication: "/partners/apply",
  guideRequest: "/guides/request",
  newsletter: "/newsletter/subscribe",
} as const;
