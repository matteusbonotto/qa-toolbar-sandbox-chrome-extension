// Moedas que o Checkout aceita (decisão D-0006). A moeda base de cada Price fica em
// stripe_prices.currency; as outras precisam existir em stripe_prices.currency_amounts, que espelha
// os currency_options do Price no Stripe.
export const CHECKOUT_CURRENCIES = ["brl", "usd", "eur"];

export function parseCheckoutCurrency(value: unknown): string | undefined | null {
  if (value === undefined || value === null || value === "") return undefined;
  const currency = String(value).trim().toLowerCase();
  return CHECKOUT_CURRENCIES.includes(currency) ? currency : null;
}

export type CurrencyResolution =
  | { ok: true; currency: string }
  | { ok: false; code: "currency_not_available" | "voucher_currency_mismatch" };

export function resolveCheckoutCurrency(
  requested: string | undefined,
  price: { currency: string; currency_amounts?: unknown },
  // Moeda de um voucher de valor fixo (amount_off). Null para voucher percentual ou sem voucher.
  fixedVoucherCurrency: string | null,
): CurrencyResolution {
  const base = price.currency.toLowerCase();
  const currency = requested ?? base;
  const amounts = (price.currency_amounts ?? {}) as Record<string, unknown>;
  if (currency !== base && !(Number(amounts[currency]) > 0)) return { ok: false, code: "currency_not_available" };
  if (fixedVoucherCurrency && fixedVoucherCurrency.toLowerCase() !== currency) {
    return { ok: false, code: "voucher_currency_mismatch" };
  }
  return { ok: true, currency };
}
