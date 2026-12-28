import { describe, expect, it } from "vitest";
import { CURRENCY_STORAGE_KEY, detectCurrency, preferredCurrency } from "./currency";

describe("detectCurrency", () => {
  it("uses the region of the browser language", () => {
    expect(detectCurrency(["pt-BR"], "Europe/Lisbon")).toBe("brl");
    expect(detectCurrency(["de-DE", "en"], "America/New_York")).toBe("eur");
    expect(detectCurrency(["pt-PT"], undefined)).toBe("eur");
    expect(detectCurrency(["bg-BG"], undefined)).toBe("eur");
    expect(detectCurrency(["en-US"], "America/Sao_Paulo")).toBe("usd");
    expect(detectCurrency(["en-GB"], "Europe/London")).toBe("usd");
    expect(detectCurrency(["es-MX"], undefined)).toBe("usd");
  });

  it("falls back to the time zone when the language has no region", () => {
    expect(detectCurrency(["pt"], "America/Manaus")).toBe("brl");
    expect(detectCurrency(["en"], "Europe/Berlin")).toBe("eur");
    expect(detectCurrency(["es"], "America/Bogota")).toBe("usd");
    expect(detectCurrency([], undefined)).toBe("usd");
    expect(detectCurrency(["not a locale"], "Europe/Madrid")).toBe("eur");
  });
});

describe("preferredCurrency", () => {
  it("a saved choice wins over detection, invalid values are ignored", () => {
    expect(preferredCurrency({ getItem: (key) => (key === CURRENCY_STORAGE_KEY ? "eur" : null) })).toBe("eur");
    const detected = preferredCurrency({ getItem: () => null });
    expect(preferredCurrency({ getItem: () => "gbp" })).toBe(detected);
  });
});
