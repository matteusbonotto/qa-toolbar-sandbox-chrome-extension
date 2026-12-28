// Pure validation for the Admin write forms. Every rule here mirrors a constraint that already
// exists elsewhere (Postgres CHECK in supabase/schema.sql or the redemption Edge Functions), so the
// founder gets a readable message before the request instead of a raw constraint violation, or
// worse, a row that saves fine but can never be used.
import type { VoucherKind } from "./types";

// voucher-redeem, voucher-preview and checkout-create-session all reject codes outside this
// pattern (after trim + toUpperCase) before hashing. A code saved with a space, "_" or accents, or
// shorter than 6, is stored by the Admin but can never be redeemed.
const VOUCHER_CODE_PATTERN = /^[A-Z0-9-]{6,64}$/;

export function normalizeVoucherCode(raw: string): string {
  return raw.trim().toUpperCase();
}

export function voucherCodeError(raw: string): string | null {
  const code = normalizeVoucherCode(raw);
  if (!code) return "Informe o código ou use Gerar código seguro.";
  if (!VOUCHER_CODE_PATTERN.test(code)) {
    return "Código inválido: use de 6 a 64 caracteres, só letras sem acento, números e hífen (ex.: LANCAMENTO-20).";
  }
  return null;
}

export type DiscountMode = "percent" | "amount";

export interface KindFormInput {
  label: string;
  kind: VoucherKind;
  planId: string;
  grantDays: string;
  discountMode: DiscountMode;
  discountValue: string;
}

export interface KindFields {
  label: string;
  kind: VoucherKind;
  planId: string | null;
  grantDays: number | null;
  discountPercentOff: number | null;
  discountAmountOffMinor: number | null;
}

function integerFrom(raw: string): number | null {
  const trimmed = raw.trim();
  return /^\d+$/.test(trimmed) ? Number(trimmed) : null;
}

// Mirrors vouchers_kind_fields_check / voucher_campaigns_kind_fields_check: days needs plan + days,
// lifetime needs plan, discount needs exactly one of percent (1..100) or amount (> 0).
// maxGrantDays: 3650 for vouchers, 36500 for campaigns (their CHECKs differ).
export function buildKindFields(input: KindFormInput, maxGrantDays: number): { fields: KindFields } | { error: string } {
  const label = input.label.trim();
  if (label.length < 3 || label.length > 100) return { error: "O rótulo precisa ter de 3 a 100 caracteres." };
  if (input.kind !== "discount" && !input.planId) return { error: "Selecione o plano que o código concede." };
  let grantDays: number | null = null;
  if (input.kind === "days") {
    grantDays = integerFrom(input.grantDays);
    if (grantDays === null || grantDays < 1 || grantDays > maxGrantDays) {
      return { error: `Dias concedidos: informe um número inteiro de 1 a ${maxGrantDays}.` };
    }
  }
  let discountPercentOff: number | null = null;
  let discountAmountOffMinor: number | null = null;
  if (input.kind === "discount") {
    const numeric = Number(input.discountValue.trim().replace(",", "."));
    if (!input.discountValue.trim() || !Number.isFinite(numeric) || numeric <= 0) {
      return { error: "Informe o valor do desconto (maior que zero)." };
    }
    if (input.discountMode === "percent") {
      discountPercentOff = Math.round(numeric);
      if (discountPercentOff < 1 || discountPercentOff > 100) return { error: "Desconto percentual: use de 1 a 100." };
    } else {
      discountAmountOffMinor = Math.round(numeric * 100);
    }
  }
  return {
    fields: {
      label,
      kind: input.kind,
      planId: input.planId || null,
      grantDays,
      discountPercentOff,
      discountAmountOffMinor,
    },
  };
}

// Empty = no limit (null). Otherwise a whole number from 1 to max.
export function optionalPositiveInteger(raw: string, max: number): { value: number | null } | { error: string } {
  if (!raw.trim()) return { value: null };
  const value = integerFrom(raw);
  if (value === null || value < 1 || value > max) return { error: `Use um número inteiro de 1 a ${max}.` };
  return { value };
}

// license_keys.key_prefix CHECK is '^QTS-[A-Z0-9-]{4,32}$'; createLicenseKey adds "QTS-".
export function licenseSuffixError(raw: string): string | null {
  return /^[A-Z0-9-]{4,32}$/.test(raw.trim().toUpperCase())
    ? null
    : "Sufixo inválido: use de 4 a 32 caracteres, só letras sem acento, números e hífen (ex.: EMPRESA-2026).";
}
