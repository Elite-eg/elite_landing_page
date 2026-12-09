import type { PlacedOrder, SubscriptionOrder } from "@/lib/subscriptions";
import { mockPlaceOrder, mockSendReceipt } from "./mock/mockCheckoutBackend";

/**
 * Albiruni subscription orders, called from the browser (ApiService sends the session token).
 *
 * DRAFT: simulated in `./mock` until the backend and the payment gateway exist (TBD: `API_ENDPOINTS.subscriptions`).
 * To connect the API, replace each mock call with an `ApiService` call returning the same data, then delete `./mock`.
 * TODO(api): card details go to the gateway (its hosted fields or redirect), never to our backend.
 */

/** Places the order; online methods are charged before it resolves. */
export async function placeSubscriptionOrder(order: SubscriptionOrder): Promise<PlacedOrder> {
  return mockPlaceOrder(order);
}

/** Sends the bank transfer receipt of an order (multipart, `API_ENDPOINTS.subscriptions.receipt`). True when accepted. */
export async function sendTransferReceipt(orderNumber: string, receipt: File): Promise<boolean> {
  const body = new FormData();
  body.append("orderNumber", orderNumber);
  body.append("receipt", receipt);
  return mockSendReceipt(body);
}
