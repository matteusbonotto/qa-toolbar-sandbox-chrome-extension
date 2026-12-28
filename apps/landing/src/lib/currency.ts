// Moeda da página de planos (decisão D-0006): Brasil paga em real, zona do euro em euro e o resto do
// mundo em dólar. A região vem do idioma do navegador (pt-BR, de-DE...) e, se o idioma não tiver
// região (ex.: "en"), do fuso horário. A escolha manual no seletor fica salva e vence a detecção.
export type Currency = "brl" | "usd" | "eur";

export const CURRENCIES: Currency[] = ["brl", "usd", "eur"];
export const CURRENCY_STORAGE_KEY = "qts:pricing-currency";

// Países do euro (Bulgária desde 2026-01-01) e microestados que usam o euro como moeda oficial.
const EURO_COUNTRIES = new Set([
  "AT", "BE", "BG", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT",
  "NL", "PT", "SK", "SI", "ES", "AD", "MC", "SM", "VA", "ME", "XK",
]);

const EURO_TIME_ZONES = new Set([
  "Europe/Vienna", "Europe/Brussels", "Europe/Sofia", "Europe/Zagreb", "Asia/Nicosia", "Asia/Famagusta",
  "Europe/Nicosia", "Europe/Tallinn", "Europe/Helsinki", "Europe/Mariehamn", "Europe/Paris", "Europe/Berlin",
  "Europe/Busingen", "Europe/Athens", "Europe/Dublin", "Europe/Rome", "Europe/Riga", "Europe/Vilnius",
  "Europe/Luxembourg", "Europe/Malta", "Europe/Amsterdam", "Europe/Lisbon", "Atlantic/Azores",
  "Atlantic/Madeira", "Europe/Bratislava", "Europe/Ljubljana", "Europe/Madrid", "Atlantic/Canary",
  "Africa/Ceuta", "Europe/Andorra", "Europe/Monaco", "Europe/San_Marino", "Europe/Vatican", "Europe/Podgorica",
]);

const BRAZIL_TIME_ZONES = new Set([
  "America/Sao_Paulo", "America/Bahia", "America/Fortaleza", "America/Recife", "America/Maceio",
  "America/Belem", "America/Araguaina", "America/Santarem", "America/Manaus", "America/Cuiaba",
  "America/Campo_Grande", "America/Porto_Velho", "America/Boa_Vista", "America/Rio_Branco",
  "America/Eirunepe", "America/Noronha",
]);

function regionOf(language: string): string | null {
  try {
    return new Intl.Locale(language).region ?? null;
  } catch {
    return null;
  }
}

function currencyForCountry(country: string): Currency {
  if (country === "BR") return "brl";
  return EURO_COUNTRIES.has(country) ? "eur" : "usd";
}

export function detectCurrency(languages: readonly string[], timeZone: string | undefined): Currency {
  const region = languages.map(regionOf).find(Boolean);
  if (region) return currencyForCountry(region.toUpperCase());
  if (timeZone && BRAZIL_TIME_ZONES.has(timeZone)) return "brl";
  if (timeZone && EURO_TIME_ZONES.has(timeZone)) return "eur";
  return "usd";
}

export function isCurrency(value: unknown): value is Currency {
  return typeof value === "string" && (CURRENCIES as string[]).includes(value);
}

export function preferredCurrency(storage: Pick<Storage, "getItem"> | null = safeStorage()): Currency {
  const saved = storage?.getItem(CURRENCY_STORAGE_KEY);
  if (isCurrency(saved)) return saved;
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  let timeZone: string | undefined;
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch {
    timeZone = undefined;
  }
  return detectCurrency(languages, timeZone);
}

export function savePreferredCurrency(currency: Currency, storage: Pick<Storage, "setItem"> | null = safeStorage()): void {
  try {
    storage?.setItem(CURRENCY_STORAGE_KEY, currency);
  } catch {
    // Private mode or full storage: the choice just lasts for this visit.
  }
}

function safeStorage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}
