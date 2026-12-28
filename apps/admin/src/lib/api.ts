import { supabase } from "./supabaseClient";
import { sha256Hex } from "./hash";
import { licenseSuffixError } from "./adminForms";
import type {
  AuditLogEntry,
  DashboardMetrics,
  EntitlementGrant,
  EntitlementSource,
  Feature,
  LicenseActivation,
  LicenseKey,
  Plan,
  PlanFeatureValue,
  Profile,
  Referral,
  Role,
  Subscription,
  UserRole,
  LegalRegistration,
  LegalRegistrationStatus,
  Voucher,
  VoucherCampaign,
  VoucherKind,
} from "./types";

function requireClient() {
  if (!supabase) throw new Error("Supabase não configurado - defina VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY.");
  return supabase;
}

// PostgREST answers an UPDATE/DELETE that matched zero rows with success, and RLS turns a write by
// a session whose MFA proof expired into exactly that: zero rows, no error. Without this check the
// Admin reloaded the list and the button looked like it "did nothing".
function assertChanged(rows: unknown[] | null) {
  if (!rows?.length) {
    throw new Error("Nada foi alterado. A sessão de administrador pode ter expirado ou o registro mudou (ex.: campanha que acabou de receber resgate). Atualize a página ou entre de novo.");
  }
}

// ---------- Plans ----------
export async function listPlans(): Promise<Plan[]> {
  const { data, error } = await requireClient().from("plans").select("*").order("created_at");
  if (error) throw error;
  return data ?? [];
}

// ---------- Features / plan_features (per-plan feature flags) ----------
export async function listFeatures(): Promise<Feature[]> {
  const { data, error } = await requireClient().from("features").select("*").order("key");
  if (error) throw error;
  return data ?? [];
}

export async function listPlanFeatures(): Promise<PlanFeatureValue[]> {
  const { data, error } = await requireClient().from("plan_features").select("plan_id,feature_id,value");
  if (error) throw error;
  return data ?? [];
}

export async function setPlanFeatureValue(planId: string, featureId: string, value: boolean | number | string) {
  const { error } = await requireClient().from("plan_features")
    .upsert({ plan_id: planId, feature_id: featureId, value }, { onConflict: "plan_id,feature_id" });
  if (error) throw error;
}

// ---------- Dashboard ----------
// List-price MRR per currency. A subscription without a paid invoice yet counts in the base currency.
export function monthlyRecurringRevenue(
  subscriptions: { status: string; provider_price_id: string; provider_subscription_id?: string | null }[],
  priceById: Map<string, { billing_cycle: string; amount_minor: number; currency: string; currency_amounts?: unknown }>,
  currencyBySubscription: Map<string, string>,
): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const subscription of subscriptions) {
    const price = priceById.get(subscription.provider_price_id);
    if (subscription.status !== "active" || !price) continue;
    const currency = currencyBySubscription.get(subscription.provider_subscription_id ?? "") ?? price.currency;
    const amount = currency === price.currency
      ? Number(price.amount_minor)
      : Number((price.currency_amounts as Record<string, unknown> | null)?.[currency] ?? 0);
    if (!amount) continue;
    totals[currency] = (totals[currency] ?? 0) + (price.billing_cycle === "yearly" ? Math.round(amount / 12) : amount);
  }
  return totals;
}

export async function getDashboardMetrics(): Promise<DashboardMetrics> {
  const client = requireClient();
  const [subscriptions, prices, vouchers, licenses, referrals, profiles, paidInvoices] = await Promise.all([
    client.from("subscriptions").select("status,provider_price_id,provider_subscription_id", { count: "exact" }),
    client.from("stripe_prices").select("*").eq("is_active", true),
    client.from("vouchers").select("status", { count: "exact" }),
    client.from("license_activations").select("revoked_at", { count: "exact" }).is("revoked_at", null),
    client.from("referrals").select("status", { count: "exact" }).in("status", ["qualified", "rewarded"]),
    client.from("profiles").select("id", { count: "exact", head: true }),
    // A Price serves brl/usd/eur (D-0006); the currency a subscription really pays comes from its invoices.
    client.from("payment_events").select("provider_subscription_id,currency").eq("event_type", "invoice.paid")
      .not("provider_subscription_id", "is", null).order("created_at", { ascending: false }).limit(1000),
  ]);
  for (const result of [subscriptions, prices, vouchers, licenses, referrals, profiles, paidInvoices]) {
    if (result.error) throw result.error;
  }
  const subs = subscriptions.data ?? [];
  const priceById = new Map((prices.data ?? []).map((price) => [price.provider_price_id, price]));
  const vList = vouchers.data ?? [];
  const currencyBySubscription = new Map<string, string>();
  for (const event of paidInvoices.data ?? []) {
    if (event.provider_subscription_id && event.currency && !currencyBySubscription.has(event.provider_subscription_id)) {
      currencyBySubscription.set(event.provider_subscription_id, event.currency);
    }
  }
  return {
    monthlyRecurringRevenueByCurrency: monthlyRecurringRevenue(subs, priceById, currencyBySubscription),
    activeSubscriptions: subs.filter((s) => s.status === "active").length,
    trialingSubscriptions: subs.filter((s) => s.status === "trialing").length,
    vouchersRedeemed: vList.filter((v) => v.status === "used").length,
    vouchersAvailable: vList.filter((v) => v.status === "available").length,
    activeLicenses: licenses.count ?? 0,
    qualifiedReferrals: referrals.count ?? 0,
    totalUsers: profiles.count ?? 0,
  };
}

// ---------- Vouchers ----------
export async function listVouchers(): Promise<Voucher[]> {
  const { data, error } = await requireClient().from("vouchers").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export interface VoucherInput {
  label: string;
  kind: VoucherKind;
  planId: string | null;
  grantDays: number | null;
  discountPercentOff: number | null;
  discountAmountOffMinor: number | null;
  expiresAt: string | null;
  /** null = any e-mail (see lib/emailDomains.ts). Enforced by the redemption RPCs in Postgres. */
  allowedEmailDomains: string[] | null;
}

function voucherKindFields(input: VoucherInput) {
  return {
    kind: input.kind,
    plan_id: input.planId,
    grant_days: input.grantDays,
    discount_percent_off: input.discountPercentOff,
    discount_amount_off_minor: input.discountAmountOffMinor,
    discount_currency: input.discountPercentOff || input.discountAmountOffMinor ? "brl" : null,
    allowed_email_domains: input.allowedEmailDomains,
  };
}

// vouchers.code_hash and voucher_campaigns.code_hash are unique only within their own table, but
// redemption looks the hash up in both and the campaign wins, so a voucher sharing a campaign's
// code (or the reverse) would silently redeem the wrong thing.
async function assertCodeUnused(codeHash: string) {
  const client = requireClient();
  const [vouchers, campaigns] = await Promise.all([
    client.from("vouchers").select("id").eq("code_hash", codeHash).limit(1),
    client.from("voucher_campaigns").select("id").eq("code_hash", codeHash).limit(1),
  ]);
  if (vouchers.error) throw vouchers.error;
  if (campaigns.error) throw campaigns.error;
  if (vouchers.data?.length || campaigns.data?.length) {
    throw new Error("Esse código já está em uso por outro voucher ou campanha. Gere ou digite outro.");
  }
}

export async function createVoucher(input: VoucherInput & { code: string }) {
  const codeHash = await sha256Hex(input.code);
  await assertCodeUnused(codeHash);
  const { error } = await requireClient().from("vouchers").insert({
    code_hash: codeHash,
    label: input.label,
    ...voucherKindFields(input),
    expires_at: input.expiresAt,
    status: "available",
  });
  if (error) throw error;
}

export async function setVoucherStatus(id: string, status: "available" | "disabled") {
  const { data, error } = await requireClient().from("vouchers").update({ status }).eq("id", id).select("id");
  if (error) throw error;
  assertChanged(data);
}

// A used single-use voucher can never be redeemed again regardless -- its `status` alone already
// prevents a second redemption -- so relabeling or deleting the record afterward is just
// bookkeeping and can't cause a double-grant. Previously blocked with `.neq("status", "used")`,
// which silently no-op'd (Supabase doesn't error on a zero-row update/delete) instead of visibly
// refusing, so admins saw "Excluir"/"Editar" just do nothing on a used voucher.
export async function updateVoucher(id: string, input: VoucherInput) {
  const { data, error } = await requireClient().from("vouchers")
    .update({ label: input.label, ...voucherKindFields(input), expires_at: input.expiresAt })
    .eq("id", id).select("id");
  if (error) throw error;
  assertChanged(data);
}

export async function deleteVoucher(id: string) {
  const { data, error } = await requireClient().from("vouchers").delete().eq("id", id).select("id");
  if (error) throw error;
  assertChanged(data);
}

// ---------- Voucher campaigns (multi-redemption codes: discount / extra days / lifetime) ----------
export async function listVoucherCampaigns(): Promise<VoucherCampaign[]> {
  const { data, error } = await requireClient().from("voucher_campaigns").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export interface VoucherCampaignInput {
  label: string;
  kind: VoucherKind;
  planId: string | null;
  grantDays: number | null;
  discountPercentOff: number | null;
  discountAmountOffMinor: number | null;
  maximumRedemptions: number | null;
  expiresAt: string | null;
  /** null = any e-mail (see lib/emailDomains.ts). Enforced by the redemption RPCs in Postgres. */
  allowedEmailDomains: string[] | null;
}

function campaignKindFields(input: VoucherCampaignInput) {
  return {
    kind: input.kind,
    plan_id: input.planId,
    grant_days: input.grantDays,
    discount_percent_off: input.discountPercentOff,
    discount_amount_off_minor: input.discountAmountOffMinor,
    discount_currency: input.discountPercentOff || input.discountAmountOffMinor ? "brl" : null,
    allowed_email_domains: input.allowedEmailDomains,
  };
}

export async function createVoucherCampaign(input: VoucherCampaignInput & { code: string }) {
  const codeHash = await sha256Hex(input.code);
  await assertCodeUnused(codeHash);
  const { error } = await requireClient().from("voucher_campaigns").insert({
    code_hash: codeHash,
    label: input.label,
    ...campaignKindFields(input),
    maximum_redemptions: input.maximumRedemptions,
    expires_at: input.expiresAt,
    enabled: true,
  });
  if (error) throw error;
}

export async function setVoucherCampaignEnabled(id: string, enabled: boolean) {
  const { data, error } = await requireClient().from("voucher_campaigns").update({ enabled }).eq("id", id).select("id");
  if (error) throw error;
  assertChanged(data);
}

export async function updateVoucherCampaign(id: string, input: VoucherCampaignInput) {
  const { data, error } = await requireClient().from("voucher_campaigns")
    .update({ label: input.label, ...campaignKindFields(input), maximum_redemptions: input.maximumRedemptions, expires_at: input.expiresAt })
    .eq("id", id).select("id");
  if (error) throw error;
  assertChanged(data);
}

export async function deleteVoucherCampaign(id: string) {
  const { data, error } = await requireClient().from("voucher_campaigns").delete().eq("id", id).eq("redemption_count", 0).select("id");
  if (error) throw error;
  assertChanged(data);
}

// ---------- Entitlement grants (manual access) ----------
export async function listEntitlementGrants(): Promise<EntitlementGrant[]> {
  const { data, error } = await requireClient().from("entitlement_grants").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createEntitlementGrant(input: {
  userId: string;
  planId: string;
  source: Extract<EntitlementSource, "manual" | "founder" | "trial">;
  expiresAt: string | null;
}) {
  const client = requireClient();
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(input.userId)) {
    throw new Error("Selecione um usuário válido.");
  }
  if (!input.planId) throw new Error("Selecione o plano que será concedido.");
  const { data: plan, error: planError } = await client.from("plans")
    .select("id").eq("id", input.planId).eq("is_active", true).maybeSingle();
  if (planError || !plan) throw new Error("O plano selecionado não está ativo.");
  const { data: activeAdministrativeGrants, error: grantError } = await client.from("entitlement_grants")
    .select("id").eq("user_id", input.userId)
    // Only grants made on this screen (source_reference null). The automatic free trial
    // ('initial-free-trial') and referral/campaign/roulette rewards are also manual/trial rows but
    // carry a source_reference; counting them blocked every courtesy grant to a user in trial.
    .in("source", ["manual", "founder", "trial"]).is("source_reference", null).is("revoked_at", null)
    .or(`expires_at.is.null,expires_at.gt.${new Date().toISOString()}`).limit(1);
  if (grantError) throw grantError;
  if (activeAdministrativeGrants?.length) {
    throw new Error("Este usuário já possui uma concessão administrativa ativa. Revogue a concessão anterior antes de criar outra.");
  }
  const { error } = await client.from("entitlement_grants").insert({
    user_id: input.userId,
    plan_id: input.planId,
    source: input.source,
    expires_at: input.expiresAt,
  });
  if (error) throw error;
}

export async function revokeEntitlementGrant(id: string) {
  const { data, error } = await requireClient().from("entitlement_grants").update({ revoked_at: new Date().toISOString() }).eq("id", id).select("id");
  if (error) throw error;
  assertChanged(data);
}

// ---------- Licenses ----------
export async function listLicenseKeys(): Promise<LicenseKey[]> {
  const { data, error } = await requireClient().from("license_keys").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function listLicenseActivations(): Promise<LicenseActivation[]> {
  const { data, error } = await requireClient().from("license_activations").select("*").order("activated_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function createLicenseKey(input: { keySuffix: string; planId: string; maximumActivations: number; expiresAt: string | null; createdBy: string }) {
  const suffixError = licenseSuffixError(input.keySuffix);
  if (suffixError) throw new Error(suffixError);
  const prefix = `QTS-${input.keySuffix.trim().toUpperCase()}`;
  const keyHash = await sha256Hex(prefix);
  const { error } = await requireClient().from("license_keys").insert({
    key_prefix: prefix,
    key_hash: keyHash,
    plan_id: input.planId,
    maximum_activations: input.maximumActivations,
    expires_at: input.expiresAt,
    created_by: input.createdBy,
  });
  if (error) throw error;
}

export async function revokeLicenseKey(id: string) {
  const { data, error } = await requireClient().from("license_keys").update({ revoked_at: new Date().toISOString() }).eq("id", id).select("id");
  if (error) throw error;
  assertChanged(data);
}

export async function unrevokeLicenseKey(id: string) {
  const { data, error } = await requireClient().from("license_keys").update({ revoked_at: null }).eq("id", id).select("id");
  if (error) throw error;
  assertChanged(data);
}

// license_activations has ON DELETE CASCADE on license_key_id, so deleting a key with activations
// would silently wipe that install history -- callers must only offer this once the caller has
// confirmed there are no activations left (mirrors deleteVoucherCampaign's redemption_count guard).
export async function deleteLicenseKey(id: string) {
  const { data, error } = await requireClient().from("license_keys").delete().eq("id", id).select("id");
  if (error) throw error;
  assertChanged(data);
}

// ---------- Users / roles ----------
export async function listProfiles(): Promise<Profile[]> {
  const { data, error } = await requireClient().rpc("admin_list_users");
  if (error) throw error;
  return data ?? [];
}

export async function listRoles(): Promise<Role[]> {
  const { data, error } = await requireClient().from("roles").select("*").order("key");
  if (error) throw error;
  return data ?? [];
}

export async function listUserRoles(): Promise<UserRole[]> {
  const { data, error } = await requireClient().from("user_roles").select("*");
  if (error) throw error;
  return data ?? [];
}

export async function grantRole(userId: string, roleId: string, grantedBy: string, reason: string) {
  const { error } = await requireClient().from("user_roles").insert({ user_id: userId, role_id: roleId, granted_by: grantedBy, reason });
  if (error) throw error;
}

export async function revokeRole(userId: string, roleId: string) {
  const { data, error } = await requireClient().from("user_roles").delete().eq("user_id", userId).eq("role_id", roleId).select("user_id");
  if (error) throw error;
  assertChanged(data);
}

// ---------- Read-only context for the dashboard/users screens ----------
export async function listSubscriptions(): Promise<Subscription[]> {
  const { data, error } = await requireClient().from("subscriptions").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export async function listReferrals(): Promise<Referral[]> {
  const { data, error } = await requireClient().from("referrals").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data ?? [];
}

export interface CampaignSubmission { id:string; user_id:string; campaign_key:string; social_post_url:string; linkedin_post_url:string; product_feedback:string; disclosure_confirmed:boolean; status:"pending"|"approved"|"rejected"; submitted_at:string; reviewed_at:string|null; review_notes:string|null; review_criteria:Record<string,boolean>; reward_grant_id:string|null; resubmission_count:number; }
export async function listCampaignSubmissions(): Promise<CampaignSubmission[]> {
  const { data, error } = await requireClient().from("engagement_campaign_submissions").select("*").order("submitted_at", { ascending: false });
  if (error) throw error; return data ?? [];
}
export type CampaignReviewCriteria = { socialPostPublic:boolean; socialPostDescribesUse:boolean; linkedinPostPublic:boolean; linkedinPostDescribesUse:boolean; campaignDisclosureVisible:boolean; productFeedbackUseful:boolean; identityConsistent:boolean };
export async function reviewCampaignSubmission(id:string, approve:boolean, notes:string, criteria:CampaignReviewCriteria) {
  const { error } = await requireClient().rpc("review_engagement_campaign", { submission_id_input:id, approve, notes, criteria });
  if (error) throw error;
}

export interface ReferralProfile { user_id:string; referral_code:string; qualified_referrals:number; enabled:boolean; internal_notes:string|null; created_at:string; updated_at:string; }
export async function listReferralProfiles(): Promise<ReferralProfile[]> {
  const { data, error } = await requireClient().from("referral_profiles").select("*").order("created_at", { ascending:false });
  if (error) throw error; return data ?? [];
}
export async function manageAffiliateProfile(userId:string, enabled:boolean, notes:string) {
  const { error } = await requireClient().rpc("manage_affiliate_profile", { target_user_id:userId, is_enabled:enabled, notes });
  if (error) throw error;
}

export interface RewardProgram { id:string; key:string; name:string; points_per_spin:number; enabled:boolean; max_spins_per_user_per_day:number; starts_at:string|null; ends_at:string|null; }
export interface RewardPrize { id:string; program_id:string; key:string; label_pt:string; kind:"discount_percent"|"plan_days"; discount_percent:number|null; grant_days:number|null; weight:number; minimum_lifetime_points:number; maximum_global_awards:number|null; awarded_count:number; enabled:boolean; display_order:number; }
export interface RewardWallet { user_id:string; available_points:number; pending_points:number; lifetime_points:number; spent_points:number; debt_points:number; updated_at:string; }
export interface RewardPointEntry { id:string; user_id:string; event_kind:string; points:number; status:string; source_type:string; source_reference:string; reason:string|null; created_at:string; }
export interface RewardSpin { id:string; user_id:string; points_spent:number; prize_snapshot:Record<string,unknown>; random_digest:string; created_at:string; }
export interface RewardBenefit { id:string; user_id:string; kind:string; discount_percent:number|null; grant_days:number|null; status:string; expires_at:string; created_at:string; }
export async function getRewardAdminData(){
  const client=requireClient(); const [programs,prizes,wallets,entries,spins,benefits]=await Promise.all([
    client.from("reward_programs").select("*").order("created_at",{ascending:false}),
    client.from("reward_prizes").select("*").order("display_order"),
    client.from("reward_wallets").select("*").order("lifetime_points",{ascending:false}).limit(500),
    client.from("reward_point_entries").select("*").order("created_at",{ascending:false}).limit(1000),
    client.from("reward_spins").select("*").order("created_at",{ascending:false}).limit(500),
    client.from("reward_benefits").select("*").order("created_at",{ascending:false}).limit(500),
  ]); for(const result of [programs,prizes,wallets,entries,spins,benefits])if(result.error)throw result.error;
  return {programs:(programs.data||[]) as RewardProgram[],prizes:(prizes.data||[]) as RewardPrize[],wallets:(wallets.data||[]) as RewardWallet[],entries:(entries.data||[]) as RewardPointEntry[],spins:(spins.data||[]) as RewardSpin[],benefits:(benefits.data||[]) as RewardBenefit[]};
}
export async function updateRewardProgram(id:string,input:Partial<Pick<RewardProgram,"enabled"|"points_per_spin"|"max_spins_per_user_per_day"|"starts_at"|"ends_at">>){const {data,error}=await requireClient().from("reward_programs").update({...input,updated_at:new Date().toISOString()}).eq("id",id).select("id");if(error)throw error;assertChanged(data);}
export async function updateRewardPrize(id:string,input:Partial<Pick<RewardPrize,"weight"|"minimum_lifetime_points"|"maximum_global_awards"|"enabled">>){const {data,error}=await requireClient().from("reward_prizes").update({...input,updated_at:new Date().toISOString()}).eq("id",id).select("id");if(error)throw error;assertChanged(data);}
export async function adjustRewardPoints(userId:string,points:number,reason:string){const {error}=await requireClient().rpc("credit_reward_points",{target_user_id:userId,event_kind_input:"admin_adjustment",points_input:points,source_type_input:"admin",source_reference_input:crypto.randomUUID(),metadata_input:{reason}});if(error)throw error;}

export async function listAuditLogs(limit = 100): Promise<AuditLogEntry[]> {
  const { data, error } = await requireClient().from("audit_logs").select("*").order("created_at", { ascending: false }).limit(limit);
  if (error) throw error;
  return data ?? [];
}

// ---------- Legal registration (INPI "Registro de Programa de Computador" status) ----------
export async function getLegalRegistration(): Promise<LegalRegistration> {
  const { data, error } = await requireClient().from("legal_registration").select("*").eq("id", true).single();
  if (error) throw error;
  return data;
}

export async function updateLegalRegistration(input: {
  status: LegalRegistrationStatus;
  softwareName: string;
  holderName: string;
  protocolNumber: string | null;
  protocolDate: string | null;
  registrationNumber: string | null;
  grantDate: string | null;
  publicQueryUrl: string | null;
  publicNotice: string | null;
}) {
  const client = requireClient();
  const { data: userData } = await client.auth.getUser();
  const { data, error } = await client.from("legal_registration").update({
    status: input.status,
    software_name: input.softwareName,
    holder_name: input.holderName,
    protocol_number: input.protocolNumber,
    protocol_date: input.protocolDate,
    registration_number: input.registrationNumber,
    grant_date: input.grantDate,
    public_query_url: input.publicQueryUrl,
    public_notice: input.publicNotice,
    updated_at: new Date().toISOString(),
    updated_by: userData.user?.id ?? null,
  }).eq("id", true).select("id");
  if (error) throw error;
  assertChanged(data);
}
