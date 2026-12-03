import type { IconType } from "react-icons";
import { FaApple } from "react-icons/fa6";
import { FiCreditCard, FiDollarSign, FiHash, FiHome, FiSmartphone, FiZap } from "react-icons/fi";

/**
 * Checkout payment methods and their icons. Texts: `checkout.payment.methods.<key>`. Each country lists the ones it
 * offers in `paymentMethods` (lib/countries.ts).
 */
export const PAYMENT_METHODS = {
  card: FiCreditCard,
  fawry: FiHash,
  wallet: FiSmartphone,
  instapay: FiZap,
  applePay: FaApple,
  stcPay: FiDollarSign,
  bankTransfer: FiHome,
} as const satisfies Record<string, IconType>;

export type PaymentMethodKey = keyof typeof PAYMENT_METHODS;
