import type { Session } from "@supabase/supabase-js";
import type { PlanId } from "../data/pricingData";
import { isSupabaseConfigured, supabase } from "../lib/supabaseClient";
import { normalizeAllowedDomains } from "../lib/voucherDomains";

export type BillingCycle = "monthly" | "yearly";

export interface DisplayPrice {
  amountMinor: number;
  currency: string;
  // Every currency this Stripe Price can be charged in (base included), in minor units.
  amounts?: Record<string, number>;
}

// The same price in another currency, or undefined when the Price has no such currency option.
export function priceInCurrency(price: DisplayPrice | undefined, currency: string): DisplayPrice | undefined {
  const amountMinor = price?.amounts?.[currency] ?? (price?.currency === currency ? price.amountMinor : undefined);
  return amountMinor ? { amountMinor, currency } : undefined;
}

export type PriceCatalog = Partial<Record<PlanId, Partial<Record<BillingCycle, DisplayPrice>>>>;

export interface AccessStatus {
  active: boolean;
  plan: { key: PlanId; name: string } | null;
  source: string | null;
  expiresAt: string | null;
  billing: { status: string; cancelAtPeriodEnd: boolean; paymentConfirmed: boolean } | null;
  installUrl: string | null;
  checkedAt: string;
}

export interface CheckoutResult {
  checkoutUrl?: string;
  accessGranted?: boolean;
  expiresAt?: string | null;
  label?: string;
}

export interface VoucherPreview {
  valid: boolean;
  reason?: string;
  kind?: "discount" | "days" | "lifetime";
  label?: string;
  plan?: { key: PlanId; name: string } | null;
  grantDays?: number | null;
  discountPercentOff?: number | null;
  discountAmountOffMinor?: number | null;
  // Set when the voucher only works for e-mails of these domains (no "@", lowercase). Null or
  // absent means any e-mail. Older backends do not send it at all.
  allowedEmailDomains?: string[] | null;
}

function requireClient() {
  if (!isSupabaseConfigured || !supabase) throw new Error("backend_not_configured");
  return supabase;
}

function safeCheckoutUrl(value: unknown): string {
  const url = new URL(String(value));
  if (url.protocol !== "https:" || url.hostname !== "checkout.stripe.com" || url.username || url.password) {
    throw new Error("invalid_checkout_url");
  }
  return url.href;
}

function safeStoreUrl(value: unknown): string {
  const url = new URL(String(value));
  if (url.protocol !== "https:" || url.hostname !== "chromewebstore.google.com" || url.username || url.password) {
    throw new Error("invalid_store_url");
  }
  return url.href;
}

async function functionErrorCode(error: unknown): Promise<string> {
  if (!error || typeof error !== "object" || !("context" in error)) return "request_failed";
  const context = (error as { context?: Response }).context;
  if (!context || typeof context.clone !== "function") return "request_failed";
  const body = await context.clone().json().catch(() => null) as { error?: unknown } | null;
  return typeof body?.error === "string" ? body.error : "request_failed";
}

export async function loadPriceCatalog(): Promise<PriceCatalog> {
  const client = requireClient();
  // "*" instead of naming currency_amounts: a database not migrated yet still answers (base
  // currency only) instead of failing the whole pricing section.
  const { data, error } = await client.from("stripe_prices").select("*,plans!inner(key)").eq("is_active", true);
  if (error) throw new Error("pricing_unavailable");

  const catalog: PriceCatalog = {};
  type PriceRow = { billing_cycle: string; amount_minor: number; currency: string; currency_amounts?: unknown;
    plans: { key: string } | { key: string }[] | null };
  for (const row of (data ?? []) as unknown as PriceRow[]) {
    const planRelation = Array.isArray(row.plans) ? row.plans[0] : row.plans;
    const planKey = planRelation?.key as PlanId | undefined;
    const cycle = row.billing_cycle as BillingCycle;
    if (!planKey || !["monthly", "yearly"].includes(cycle)) continue;
    catalog[planKey] ??= {};
    const amounts: Record<string, number> = { [row.currency]: Number(row.amount_minor) };
    for (const [currency, value] of Object.entries((row.currency_amounts ?? {}) as Record<string, unknown>)) {
      if (/^[a-z]{3}$/.test(currency) && Number.isInteger(value) && Number(value) > 0) amounts[currency] = Number(value);
    }
    catalog[planKey]![cycle] = { amountMinor: Number(row.amount_minor), currency: row.currency, amounts };
  }
  return catalog;
}

export async function signIn(email: string, password: string): Promise<Session> {
  const { data, error } = await requireClient().auth.signInWithPassword({ email, password });
  if (error || !data.session) throw new Error("invalid_credentials");
  return data.session;
}

export async function signUp(email: string, password: string): Promise<Session | null> {
  const redirectTo = new URL(import.meta.env.BASE_URL, window.location.origin).href;
  const { data, error } = await requireClient().auth.signUp({
    email,
    password,
    options: { emailRedirectTo: redirectTo },
  });
  if (error) throw new Error("signup_failed");
  return data.session;
}

// The Web Store listing's own assigned ID, plus the deterministic ID every "Baixar extensão"
// sideload gets (apps/extension/manifest.json has no "key" field - that ID comes from a fixed
// keypair injected only into the separate sideload package by
// scripts/package-extension-sideload.mjs). A visitor could have either installed, and
// chrome.runtime.sendMessage only reaches an extension ID that's actually running, so both are
// tried; whichever one is installed accepts the handoff, the other just no-ops.
const candidateExtensionIds = [
  "ddaapjklnfjhjigeglgmjmadjnmdodfe",
  "piiiagolpefgheemlppmnpoiniddibjd",
  // O pacote [TESTE] só recebe sessão em desenvolvimento: em produção, outra extensão com a mesma
  // "key" pública poderia assumir esse ID e receber os tokens.
  ...(import.meta.env.DEV ? ["dppfhjpccijidcpbmmcdlbhoknkdjoll"] : []),
];

export async function handoffSessionToExtension(session: Session): Promise<boolean> {
  if (!session.access_token || !session.refresh_token || !session.expires_at) return false;
  const chromeRuntime = (globalThis as typeof globalThis & { chrome?: { runtime?: {
    lastError?: unknown;
    sendMessage?: (extensionId: string, message: unknown, callback: (response?: { accepted?: boolean }) => void) => void;
  } } }).chrome?.runtime;
  if (!chromeRuntime?.sendMessage) return false;
  const message = {
    type: "qts:landing-session-handoff",
    session: {
      accessToken: session.access_token,
      refreshToken: session.refresh_token,
      expiresAt: session.expires_at,
      user: { id: session.user.id, email: session.user.email },
    },
  };
  const results = await Promise.all(candidateExtensionIds.map((extensionId) => new Promise<boolean>((resolve) => {
    chromeRuntime.sendMessage!(extensionId, message, (response) => resolve(!chromeRuntime.lastError && response?.accepted === true));
  })));
  return results.some(Boolean);
}

export async function sendSignInLink(email: string): Promise<void> {
  const redirectTo = new URL(import.meta.env.BASE_URL, window.location.origin).href;
  const { error } = await requireClient().auth.signInWithOtp({
    email,
    options: { emailRedirectTo: redirectTo, shouldCreateUser: false },
  });
  if (error) throw new Error("magic_link_failed");
}

export async function signOut(): Promise<void> {
  const { error } = await requireClient().auth.signOut();
  if (error) throw new Error("signout_failed");
}

export async function sendPasswordReset(email: string): Promise<void> {
  const redirectTo = new URL(`${import.meta.env.BASE_URL}redefinir-senha`, window.location.origin).href;
  const { error } = await requireClient().auth.resetPasswordForEmail(email, { redirectTo });
  if (error) throw new Error("password_reset_failed");
}

export async function updatePassword(newPassword: string): Promise<void> {
  const { error } = await requireClient().auth.updateUser({ password: newPassword });
  if (error) throw new Error("password_update_failed");
}

export async function previewVoucher(code: string): Promise<VoucherPreview> {
  const client = requireClient();
  const { data, error } = await client.functions.invoke("voucher-preview", { body: { code } });
  if (error) return { valid: false, reason: await functionErrorCode(error) };
  if (!data || typeof data !== "object" || typeof (data as { valid?: unknown }).valid !== "boolean") {
    return { valid: false, reason: "request_failed" };
  }
  const preview = data as VoucherPreview;
  return { ...preview, allowedEmailDomains: normalizeAllowedDomains(preview.allowedEmailDomains) };
}

export async function startCheckout(input: {
  planId: PlanId;
  billingCycle: BillingCycle;
  voucherCode: string | null;
  currency?: string;
}): Promise<CheckoutResult> {
  const client = requireClient();
  const requestId = crypto.randomUUID();
  const { data, error } = await client.functions.invoke("checkout-create-session", {
    headers: { "x-correlation-id": requestId },
    body: {
      planKey: input.planId,
      billingCycle: input.billingCycle,
      requestId,
      ...(input.voucherCode ? { voucherCode: input.voucherCode } : {}),
      ...(input.currency ? { currency: input.currency } : {}),
    },
  });
  if (error) throw new Error(await functionErrorCode(error));
  if (data?.checkoutUrl) return { checkoutUrl: safeCheckoutUrl(data.checkoutUrl) };
  if (data?.accessGranted === true) {
    return {
      accessGranted: true,
      expiresAt: typeof data.expiresAt === "string" ? data.expiresAt : null,
      label: typeof data.label === "string" ? data.label : undefined,
    };
  }
  throw new Error("invalid_checkout_response");
}

export async function loadAccessStatus(): Promise<AccessStatus> {
  const { data, error } = await requireClient().functions.invoke("access-status", { body: {} });
  if (error) throw new Error(await functionErrorCode(error));
  if (!data || typeof data.active !== "boolean") throw new Error("invalid_access_response");
  if (data.installUrl) data.installUrl = safeStoreUrl(data.installUrl);
  return data as AccessStatus;
}

export interface CancelAccessResult {
  mode: "at_period_end" | "immediate" | "refunded";
  accessUntil: string | null;
}

export async function cancelAccess(): Promise<CancelAccessResult> {
  const { data, error } = await requireClient().functions.invoke("cancel-access", { body: {} });
  if (error) throw new Error(await functionErrorCode(error));
  if (!data?.canceled) throw new Error("invalid_cancel_response");
  return { mode: data.mode === "immediate" || data.mode === "refunded" ? data.mode : "at_period_end", accessUntil: data.accessUntil ?? null };
}
