import { pageMetadata } from "@/lib/metadata";
import { CheckoutFlow } from "./components/CheckoutFlow";

/** DRAFT route for the subscription checkout. Intentionally not in ROUTES / navigation until approved. */
const DRAFT_PATH = "/draft";

export const generateMetadata = pageMetadata({ namespace: "checkout.meta", path: DRAFT_PATH, noIndex: true });

export default function DraftPage() {
  return <CheckoutFlow />;
}
