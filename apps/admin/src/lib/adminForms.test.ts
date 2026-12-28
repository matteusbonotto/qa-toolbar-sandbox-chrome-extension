import { describe, expect, it } from "vitest";
import { buildKindFields, licenseSuffixError, normalizeVoucherCode, optionalPositiveInteger, voucherCodeError, type KindFormInput } from "./adminForms";

const base: KindFormInput = { label: "Beta fechado", kind: "days", planId: "plan-1", grantDays: "30", discountMode: "percent", discountValue: "" };

describe("voucher code accepted by the Admin is redeemable by voucher-redeem", () => {
  it("accepts the generated format and lowercase input that the server uppercases", () => {
    expect(voucherCodeError("ABCD-EFGH-JKLM-NPQR")).toBeNull();
    expect(voucherCodeError("  lancamento20 ")).toBeNull();
    expect(normalizeVoucherCode("  lancamento20 ")).toBe("LANCAMENTO20");
  });

  it("rejects codes the redemption endpoints would refuse (/^[A-Z0-9-]{6,64}$/)", () => {
    for (const code of ["", "ABC12", "BEM VINDO", "PROMO_10", "AÇÃO2026", "X".repeat(65)]) {
      expect(voucherCodeError(code)).not.toBeNull();
    }
  });
});

describe("buildKindFields matches vouchers_kind_fields_check", () => {
  it("days voucher needs a plan and whole days within the table limit", () => {
    expect(buildKindFields(base, 3650)).toEqual({ fields: { label: "Beta fechado", kind: "days", planId: "plan-1", grantDays: 30, discountPercentOff: null, discountAmountOffMinor: null } });
    expect(buildKindFields({ ...base, grantDays: "" }, 3650)).toHaveProperty("error");
    expect(buildKindFields({ ...base, grantDays: "1.5" }, 3650)).toHaveProperty("error");
    expect(buildKindFields({ ...base, grantDays: "abc" }, 36500)).toHaveProperty("error");
    expect(buildKindFields({ ...base, grantDays: "3651" }, 3650)).toHaveProperty("error");
    expect(buildKindFields({ ...base, grantDays: "3651" }, 36500)).toHaveProperty("fields");
    expect(buildKindFields({ ...base, planId: "" }, 3650)).toHaveProperty("error");
  });

  it("label must be 3 to 100 characters after trimming", () => {
    expect(buildKindFields({ ...base, label: " ab " }, 3650)).toHaveProperty("error");
    expect(buildKindFields({ ...base, label: "a".repeat(101) }, 3650)).toHaveProperty("error");
  });

  it("lifetime sends no days; discount sends exactly one of percent or amount and may omit the plan", () => {
    expect(buildKindFields({ ...base, kind: "lifetime", grantDays: "30" }, 3650)).toMatchObject({ fields: { grantDays: null, planId: "plan-1" } });
    expect(buildKindFields({ ...base, kind: "discount", planId: "", discountValue: "20" }, 3650))
      .toMatchObject({ fields: { planId: null, grantDays: null, discountPercentOff: 20, discountAmountOffMinor: null } });
    expect(buildKindFields({ ...base, kind: "discount", discountMode: "amount", discountValue: "19,90" }, 3650))
      .toMatchObject({ fields: { discountPercentOff: null, discountAmountOffMinor: 1990 } });
    expect(buildKindFields({ ...base, kind: "discount", discountValue: "" }, 3650)).toHaveProperty("error");
    expect(buildKindFields({ ...base, kind: "discount", discountValue: "150" }, 3650)).toHaveProperty("error");
  });
});

describe("optionalPositiveInteger and licenseSuffixError", () => {
  it("empty means unlimited, otherwise a whole number in range", () => {
    expect(optionalPositiveInteger("", 10)).toEqual({ value: null });
    expect(optionalPositiveInteger("5", 10)).toEqual({ value: 5 });
    for (const raw of ["0", "-1", "2.5", "11", "dez"]) expect(optionalPositiveInteger(raw, 10)).toHaveProperty("error");
  });

  it("license suffix matches the key_prefix CHECK", () => {
    expect(licenseSuffixError("empresa-2026")).toBeNull();
    for (const raw of ["abc", "EMPRESA 2026", "X".repeat(33)]) expect(licenseSuffixError(raw)).not.toBeNull();
  });
});
