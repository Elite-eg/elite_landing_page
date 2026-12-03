import type { IconType } from "react-icons";
import { FiMonitor, FiShoppingCart, FiSmartphone } from "react-icons/fi";
import { LuMonitorSmartphone } from "react-icons/lu";
import type { CountryCode } from "@/lib/countries";

/** Option order = reading order in Arabic (the Figma frame's children reversed). */

/** Step 1 "What kind of product?" (one answer). Copy: `projectRequest.productType.options.<key>` (title, caption). */
export const PRODUCT_TYPES = [
  { key: "mobileApp", icon: FiSmartphone },
  { key: "webPlatform", icon: FiMonitor },
  { key: "appDashboard", icon: LuMonitorSmartphone },
  { key: "ecommerce", icon: FiShoppingCart },
] as const satisfies readonly { key: string; icon: IconType }[];

export type ProductTypeKey = (typeof PRODUCT_TYPES)[number]["key"];
export const PRODUCT_TYPE_KEYS: readonly ProductTypeKey[] = PRODUCT_TYPES.map(({ key }) => key);

/** Step 2 "What should the product do?" (any number). Labels: `projectRequest.features.options.<key>`. */
export const FEATURES = [
  "adminDashboard",
  "multiLanguage",
  "reviews",
  "inAppChat",
  "erpIntegration",
  "otpLogin",
  "onlinePayment",
  "maps",
  "booking",
  "pushNotifications",
] as const;

/** Step 3 "Who will use it?" (at least one). Labels: `projectRequest.users.options.<key>`. */
export const USER_TYPES = ["customer", "provider", "admin"] as const;

/** Step 4 launch market. Labels: `projectRequest.launch.markets.<key>`. */
export const LAUNCH_MARKETS = ["egypt", "saudi", "gulf"] as const;

/** Step 4 launch timing. Labels: `projectRequest.launch.timings.<key>`. */
export const LAUNCH_TIMINGS = ["within3Months", "threeToSixMonths", "notSure"] as const;

export type LaunchMarket = (typeof LAUNCH_MARKETS)[number];
export type LaunchTiming = (typeof LAUNCH_TIMINGS)[number];

/** The market answer starts at the visitor's country (header switcher); the timing at "not sure yet". */
export const DEFAULT_MARKET: Record<CountryCode, LaunchMarket> = { EG: "egypt", SA: "saudi" };
export const DEFAULT_TIMING: LaunchTiming = "notSure";

/**
 * Step 5 optional attachment (deck, screen mockups, an example). TBD: owner / backend to confirm the size limit and
 * the accepted types. The hint and the error repeat the limit through `{maxSize}`.
 */
export const ATTACHMENT_MAX_MB = 10;
export const ATTACHMENT_MAX_BYTES = ATTACHMENT_MAX_MB * 1024 * 1024;
export const ATTACHMENT_EXTENSIONS = ["pdf", "ppt", "pptx", "doc", "docx", "png", "jpg", "jpeg", "webp", "zip"] as const;
export const ATTACHMENT_ACCEPT = ATTACHMENT_EXTENSIONS.map((extension) => `.${extension}`).join(",");

/** "What happens after you submit?" on the navy panel, in order. Copy: `projectRequest.afterSubmit.steps.<key>`. */
export const AFTER_SUBMIT_STEPS = ["review", "requirementsSession", "documentAndQuote"] as const;
