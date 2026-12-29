import type { CountryCode } from "./countries";
import type { SectorKey } from "./sectors";

/** Free-trial sign-up shapes. TBD: the backend must match. */

export const CODE_RESEND_SECONDS = 60;

export type CodeChannel = "whatsapp" | "sms";

/** A code sent to a mobile number, waiting to be entered. */
export interface CodeVerification {
  /** International form, "+20 1022994567". */
  phone: string;
  channel: CodeChannel;
}

export interface TrialSignup {
  name: string;
  companyName: string;
  /** International form, "+20 1022994567". */
  phone: string;
  email: string;
  country: CountryCode;
  sector: SectorKey;
}
