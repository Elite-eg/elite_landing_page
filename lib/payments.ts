import type { CountryCode } from "./countries";

/**
 * Every payment method, its flow, and the countries that offer it. Adding a method: a member in PaymentMethod, its
 * line in PAYMENT_METHOD_CONFIG (TypeScript asks for it), the countries in COUNTRY_PAYMENT_METHODS, and its texts
 * `checkout.payment.methods.<value>` (label + description) in both message files.
 */
export enum PaymentMethod {
  Card = "card",
  Fawry = "fawry",
  Wallet = "wallet",
  InstaPay = "instapay",
  ApplePay = "applePay",
  StcPay = "stcPay",
  BankTransfer = "bankTransfer",
}

/** What follows the order: paid through the gateway (active at once), or a bank transfer the customer sends a receipt for. */
export enum PaymentFlow {
  Online = "online",
  BankTransfer = "bankTransfer",
}

/** Fields the customer fills in under a method once it's chosen. */
export enum PaymentFields {
  Card = "card",
}

interface PaymentMethodConfig {
  flow: PaymentFlow;
  fields?: PaymentFields;
}

// TBD (gateway): Fawry and the wallets may need their own reference / phone step once the gateway is chosen.
export const PAYMENT_METHOD_CONFIG: Record<PaymentMethod, PaymentMethodConfig> = {
  [PaymentMethod.Card]: { flow: PaymentFlow.Online, fields: PaymentFields.Card },
  [PaymentMethod.Fawry]: { flow: PaymentFlow.Online },
  [PaymentMethod.Wallet]: { flow: PaymentFlow.Online },
  [PaymentMethod.InstaPay]: { flow: PaymentFlow.Online },
  [PaymentMethod.ApplePay]: { flow: PaymentFlow.Online },
  [PaymentMethod.StcPay]: { flow: PaymentFlow.Online },
  [PaymentMethod.BankTransfer]: { flow: PaymentFlow.BankTransfer },
};

/** The methods each country offers, in display order; the first is chosen when the payment step opens. */
export const COUNTRY_PAYMENT_METHODS: Record<CountryCode, readonly PaymentMethod[]> = {
  EG: [PaymentMethod.Card, PaymentMethod.Fawry, PaymentMethod.Wallet, PaymentMethod.InstaPay, PaymentMethod.BankTransfer],
  SA: [PaymentMethod.Card, PaymentMethod.ApplePay, PaymentMethod.StcPay, PaymentMethod.BankTransfer],
};

export const paymentMethodsOf = (country: CountryCode): readonly PaymentMethod[] => COUNTRY_PAYMENT_METHODS[country];

export const paymentFlowOf = (method: PaymentMethod): PaymentFlow => PAYMENT_METHOD_CONFIG[method].flow;

export const hasCardFields = (method: PaymentMethod): boolean =>
  PAYMENT_METHOD_CONFIG[method].fields === PaymentFields.Card;
