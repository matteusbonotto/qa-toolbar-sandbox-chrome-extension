import { beforeEach, describe, expect, it, vi } from "vitest";

// Minimal chainable stand-in for supabase-js: every builder method records its call and returns the
// builder; awaiting it resolves to the result queued for that table.
const calls: Array<{ table: string; method: string; args: unknown[] }> = [];
const results = new Map<string, Array<{ data: unknown; error: unknown }>>();

function builder(table: string) {
  const target: Record<string, unknown> = {};
  const proxy: unknown = new Proxy(target, {
    get(_t, method: string) {
      if (method === "then") {
        const next = results.get(table)?.shift() ?? { data: [], error: null };
        return (resolve: (value: unknown) => void) => resolve(next);
      }
      return (...args: unknown[]) => {
        calls.push({ table, method, args });
        return proxy;
      };
    },
  });
  return proxy;
}

vi.mock("./supabaseClient", () => ({ supabase: { from: (table: string) => builder(table) } }));

const api = await import("./api");

beforeEach(() => {
  calls.length = 0;
  results.clear();
});

describe("Admin writes that match zero rows fail visibly", () => {
  it("disabling a voucher throws when RLS (expired MFA) updates nothing", async () => {
    results.set("vouchers", [{ data: [], error: null }]);
    await expect(api.setVoucherStatus("v1", "disabled")).rejects.toThrow(/Nada foi alterado/);
  });

  it("succeeds when the row came back", async () => {
    results.set("vouchers", [{ data: [{ id: "v1" }], error: null }]);
    await expect(api.setVoucherStatus("v1", "disabled")).resolves.toBeUndefined();
  });

  it("deleting a campaign that just got a redemption throws instead of silently keeping it", async () => {
    results.set("voucher_campaigns", [{ data: [], error: null }]);
    await expect(api.deleteVoucherCampaign("c1")).rejects.toThrow(/Nada foi alterado/);
  });
});

describe("voucher code unique across vouchers and campaigns", () => {
  it("refuses a voucher whose code already belongs to a campaign", async () => {
    results.set("vouchers", [{ data: [], error: null }]);
    results.set("voucher_campaigns", [{ data: [{ id: "c1" }], error: null }]);
    await expect(api.createVoucher({
      code: "ACESSOBETA26", label: "Beta", kind: "days", planId: "p1", grantDays: 30,
      discountPercentOff: null, discountAmountOffMinor: null, expiresAt: null, allowedEmailDomains: null,
    })).rejects.toThrow(/já está em uso/);
    expect(calls.some((call) => call.method === "insert")).toBe(false);
  });
});

describe("manual access grant ignores the automatic free trial", () => {
  it("only counts grants without source_reference as an existing administrative grant", async () => {
    results.set("plans", [{ data: { id: "p1" }, error: null }]);
    results.set("entitlement_grants", [{ data: [], error: null }, { data: null, error: null }]);
    await api.createEntitlementGrant({ userId: "123e4567-e89b-42d3-a456-426614174000", planId: "p1", source: "manual", expiresAt: null });
    expect(calls).toContainEqual({ table: "entitlement_grants", method: "is", args: ["source_reference", null] });
    expect(calls.some((call) => call.table === "entitlement_grants" && call.method === "insert")).toBe(true);
  });
});

describe("dashboard MRR per currency (D-0006)", () => {
  it("counts each active subscription in the currency its invoices were paid in", async () => {
    results.set("subscriptions", [{ data: [
      { status: "active", provider_price_id: "price_m", provider_subscription_id: "sub_brl" },
      { status: "active", provider_price_id: "price_m", provider_subscription_id: "sub_usd" },
      { status: "active", provider_price_id: "price_y", provider_subscription_id: "sub_new" },
      { status: "canceled", provider_price_id: "price_m", provider_subscription_id: "sub_old" },
    ], error: null }]);
    results.set("stripe_prices", [{ data: [
      { provider_price_id: "price_m", billing_cycle: "monthly", amount_minor: 1900, currency: "brl", currency_amounts: { usd: 500, eur: 500 } },
      { provider_price_id: "price_y", billing_cycle: "yearly", amount_minor: 18200, currency: "brl", currency_amounts: { usd: 4800 } },
    ], error: null }]);
    results.set("payment_events", [{ data: [
      { provider_subscription_id: "sub_usd", currency: "usd" },
      { provider_subscription_id: "sub_brl", currency: "brl" },
      { provider_subscription_id: "sub_usd", currency: "brl" },
    ], error: null }]);
    const metrics = await api.getDashboardMetrics();
    expect(metrics.monthlyRecurringRevenueByCurrency).toEqual({ brl: 1900 + Math.round(18200 / 12), usd: 500 });
  });
});
