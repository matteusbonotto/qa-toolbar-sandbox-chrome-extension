import { assertEquals } from "jsr:@std/assert";
import { parseCheckoutCurrency, resolveCheckoutCurrency } from "./currency.ts";

const price = { currency: "brl", currency_amounts: { usd: 500, eur: 500 } };

Deno.test("currency in the body is optional and limited to brl/usd/eur", () => {
  assertEquals(parseCheckoutCurrency(undefined), undefined);
  assertEquals(parseCheckoutCurrency(""), undefined);
  assertEquals(parseCheckoutCurrency("USD"), "usd");
  assertEquals(parseCheckoutCurrency("eur"), "eur");
  assertEquals(parseCheckoutCurrency("gbp"), null);
  assertEquals(parseCheckoutCurrency({}), null);
});

Deno.test("old clients without currency are charged in the base currency", () => {
  assertEquals(resolveCheckoutCurrency(undefined, price, null), { ok: true, currency: "brl" });
});

Deno.test("a currency must exist in the price row", () => {
  assertEquals(resolveCheckoutCurrency("usd", price, null), { ok: true, currency: "usd" });
  assertEquals(resolveCheckoutCurrency("usd", { currency: "brl", currency_amounts: {} }, null),
    { ok: false, code: "currency_not_available" });
  assertEquals(resolveCheckoutCurrency("eur", { currency: "brl" }, null), { ok: false, code: "currency_not_available" });
});

Deno.test("fixed-amount voucher only works in its own currency, percent voucher works in any", () => {
  assertEquals(resolveCheckoutCurrency("usd", price, "brl"), { ok: false, code: "voucher_currency_mismatch" });
  assertEquals(resolveCheckoutCurrency(undefined, price, "brl"), { ok: true, currency: "brl" });
  assertEquals(resolveCheckoutCurrency("eur", price, null), { ok: true, currency: "eur" });
});
