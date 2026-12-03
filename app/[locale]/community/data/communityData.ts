import { COMMUNITY_WHATSAPP_GROUP_URL } from "@/lib/constants";
import { ROUTES } from "@/lib/routes";

/** The monthly meetup tile links to this anchor. */
export const COMMUNITY_EVENTS_ID = "events";

interface CommunityChannel {
  /** Copy: `community.channels.items.<key>`. */
  key: "whatsappGroup" | "monthlyMeetup" | "knowledgeBase";
  href: string;
  external?: boolean;
}

export const COMMUNITY_CHANNELS: readonly CommunityChannel[] = [
  { key: "whatsappGroup", href: COMMUNITY_WHATSAPP_GROUP_URL, external: true },
  { key: "monthlyMeetup", href: `${ROUTES.community}#${COMMUNITY_EVENTS_ID}` },
  { key: "knowledgeBase", href: ROUTES.learn.knowledgeBase },
];

export interface CommunityEvent {
  /** Copy: `community.events.items.<key>`. */
  key: string;
  /** Calendar day (YYYY-MM-DD), formatted in APP_TIME_ZONE. */
  date: string;
  /** Copy: `community.events.places.<place>`. */
  place: "online" | "cairo";
}

/** DRAFT SAMPLE / TBD: the Figma's events, until the real community calendar exists. */
export const SAMPLE_COMMUNITY_EVENTS: readonly CommunityEvent[] = [
  { key: "custodyWorkshop", date: "2026-10-29", place: "online" },
  { key: "fieldSalesMeetup", date: "2026-11-12", place: "cairo" },
  { key: "eInvoicingQa", date: "2026-11-26", place: "online" },
];
