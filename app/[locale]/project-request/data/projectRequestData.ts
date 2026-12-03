import type { IconType } from "react-icons";
import { FiMonitor, FiShoppingCart, FiSmartphone } from "react-icons/fi";
import { LuMonitorSmartphone } from "react-icons/lu";
import type { CountryCode } from "@/lib/countries";

// Option order = reading order in Arabic (the Figma frame's children reversed).

/** Copy: `projectRequest.productType.options.<key>` (title, caption). */
export const PRODUCT_TYPES = [
  { key: "mobileApp", icon: FiSmartphone },
  { key: "webPlatform", icon: FiMonitor },
  { key: "appDashboard", icon: LuMonitorSmartphone },
  { key: "ecommerce", icon: FiShoppingCart },
] as const satisfies readonly { key: string; icon: IconType }[];

type ProductTypeKey = (typeof PRODUCT_TYPES)[number]["key"];
export const PRODUCT_TYPE_KEYS: readonly ProductTypeKey[] = PRODUCT_TYPES.map(({ key }) => key);

/** Labels: `projectRequest.features.options.<key>`. */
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

/** Labels: `projectRequest.users.options.<key>`. */
export const USER_TYPES = ["customer", "provider", "admin"] as const;

/** Labels: `projectRequest.launch.markets.<key>`. */
export const LAUNCH_MARKETS = ["egypt", "saudi", "gulf"] as const;

/** Labels: `projectRequest.launch.timings.<key>`. */
export const LAUNCH_TIMINGS = ["within3Months", "threeToSixMonths", "notSure"] as const;

type LaunchMarket = (typeof LAUNCH_MARKETS)[number];
type LaunchTiming = (typeof LAUNCH_TIMINGS)[number];

export const DEFAULT_MARKET: Record<CountryCode, LaunchMarket> = { EG: "egypt", SA: "saudi" };
export const DEFAULT_TIMING: LaunchTiming = "notSure";

/** TBD: owner / backend to confirm the size limit and accepted types. Copy repeats the limit via `{maxSize}`. */
export const ATTACHMENT_MAX_MB = 10;
export const ATTACHMENT_MAX_BYTES = ATTACHMENT_MAX_MB * 1024 * 1024;
export const ATTACHMENT_EXTENSIONS = ["pdf", "ppt", "pptx", "doc", "docx", "png", "jpg", "jpeg", "webp", "zip"] as const;
export const ATTACHMENT_ACCEPT = ATTACHMENT_EXTENSIONS.map((extension) => `.${extension}`).join(",");

/** Copy: `projectRequest.afterSubmit.steps.<key>`. */
export const AFTER_SUBMIT_STEPS = ["review", "requirementsSession", "documentAndQuote"] as const;
