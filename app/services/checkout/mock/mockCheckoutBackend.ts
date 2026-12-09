import { orderTotals, type PlacedOrder, type SubscriptionOrder } from "@/lib/subscriptions";

/** DRAFT: what the backend will answer. Delete with this folder. */

/** Simulated gateway delay, so the forms show their sending state. */
const MOCK_LATENCY_MS = 900;

const delay = () => new Promise<void>((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));

export async function mockPlaceOrder({ country, plan, billing }: SubscriptionOrder): Promise<PlacedOrder> {
  await delay();
  const orderNumber = `ET-${String(Math.floor(Math.random() * 100_000)).padStart(5, "0")}`;
  return { orderNumber, totals: orderTotals(country, plan, billing) };
}

export async function mockSendReceipt(body: FormData): Promise<boolean> {
  await delay();
  return body.has("receipt");
}
