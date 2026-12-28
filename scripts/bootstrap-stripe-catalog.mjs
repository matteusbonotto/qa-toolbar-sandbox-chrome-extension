import fs from "node:fs";
import path from "node:path";

const envArgIndex = process.argv.indexOf("--env-file");
const envPath = path.resolve(envArgIndex >= 0 ? process.argv[envArgIndex + 1] : ".env.edge.local");
const archiveLegacy = process.argv.includes("--archive-legacy");
const confirmLive = process.argv.includes("--confirm-live");
if (!fs.existsSync(envPath)) throw new Error(`Environment file not found: ${envPath}`);
const env = Object.fromEntries(fs.readFileSync(envPath, "utf8").split(/\r?\n/)
  .map((line) => line.trim()).filter((line) => line && !line.startsWith("#") && line.includes("="))
  .map((line) => { const at = line.indexOf("="); const value = line.slice(at + 1).trim().replace(/^(["'])(.*)\1$/, "$2"); return [line.slice(0, at).trim(), value]; }));
const secretKey = confirmLive ? (env.STRIP_STOKEN ?? env.STRIPE_LIVE_SECRET_KEY ?? env.STRIP_SECRET_PROD ?? env.STRIP_SECRET_PRD) : (env.STRIPE_TEST_SECRET_KEY ?? env.STRIPE_SECRET_KEY ?? env.STRIP_SECRET);
const liveMode = secretKey?.startsWith("sk_live_");
if (!liveMode && !secretKey?.startsWith("sk_test_")) throw new Error("Catalog bootstrap requires a valid Stripe secret key.");
if (liveMode && !confirmLive) throw new Error("Live Stripe changes require --confirm-live.");

async function stripeRequest(method, endpoint, values, idempotencyKey) {
  const headers = { Authorization: `Bearer ${secretKey}` };
  if (idempotencyKey) headers["Idempotency-Key"] = idempotencyKey;
  const options = { method, headers };
  if (values) {
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    options.body = new URLSearchParams(values);
  }
  const response = await fetch(`https://api.stripe.com/v1${endpoint}`, options);
  const body = await response.json();
  if (!response.ok) throw new Error(`Stripe ${method} ${endpoint} failed: ${body.error?.message ?? response.status}`);
  return body;
}

// Catalog for the Squidev Stripe account (D-0006). That account also holds other products
// (e.g. Condonotto): everything here is matched/archived ONLY by metadata.qts_plan_key, never by
// name, so foreign products are never read as ours nor archived.
const catalogVersion = "qts-2026-12";
// Monthly / yearly (20% off) amounts in minor units. Base currency is brl; usd/eur go to
// currency_options on the same Price, so one Price id per plan/cycle serves all three currencies.
const plans = [
  { key: "regression-runner", name: "QA Toolbar Regression Runner",
    monthly: { brl: 1900, usd: 500, eur: 500 }, yearly: { brl: 18200, usd: 4800, eur: 4800 } },
  { key: "root-cause-analyst", name: "QA Toolbar Root Cause Analyst",
    monthly: { brl: 3900, usd: 900, eur: 900 }, yearly: { brl: 37400, usd: 8600, eur: 8600 } },
  { key: "release-manager", name: "QA Toolbar Release Manager",
    monthly: { brl: 6900, usd: 1500, eur: 1500 }, yearly: { brl: 66200, usd: 14400, eur: 14400 } },
];
const baseCurrency = "brl";
const extraCurrencies = ["usd", "eur"];

const sameAmounts = (price, amounts) => price.currency === baseCurrency && price.unit_amount === amounts[baseCurrency]
  && extraCurrencies.every((currency) => price.currency_options?.[currency]?.unit_amount === amounts[currency]);

// Shows which Stripe account the key belongs to before anything is written (the env file may still
// hold keys of a previous account; STRIP_STOKEN, the Squidev account key, is tried first).
const account = await stripeRequest("GET", "/account");
process.stderr.write(`Stripe account ${account.id} (${account.settings?.dashboard?.display_name ?? account.business_profile?.name ?? "no name"}), ${liveMode ? "LIVE" : "test"}\n`);
const listedProducts = await stripeRequest("GET", "/products?active=true&limit=100");
if (listedProducts.has_more) throw new Error("More than 100 active products: paginate before trusting the product lookup.");
const output = {};
const seed = [];
for (const plan of plans) {
  let product = listedProducts.data.find((item) =>
    item.metadata?.qts_plan_key === plan.key && item.metadata?.qts_catalog_version === catalogVersion);
  if (!product) {
    product = await stripeRequest("POST", "/products", {
      name: plan.name,
      // Products accept statement_descriptor (max 22 chars, used for subscription charges). If the
      // account rejects it, remove this line: the account-level descriptor is used instead.
      statement_descriptor: "QA TOOLBAR",
      "metadata[qts_plan_key]": plan.key,
      "metadata[qts_catalog_version]": catalogVersion,
    }, `qts-product-${catalogVersion}-${plan.key}`);
  }
  // currency_options is only returned when expanded.
  const listedPrices = await stripeRequest("GET",
    `/prices?active=true&product=${encodeURIComponent(product.id)}&limit=100&expand[]=data.currency_options`);
  for (const cycle of ["monthly", "yearly"]) {
    const amounts = plan[cycle];
    const interval = cycle === "monthly" ? "month" : "year";
    let price = listedPrices.data.find((item) => sameAmounts(item, amounts)
      && item.recurring?.interval === interval && item.metadata?.qts_catalog_version === catalogVersion);
    if (!price) {
      const values = {
        product: product.id,
        currency: baseCurrency,
        unit_amount: String(amounts[baseCurrency]),
        "recurring[interval]": interval,
        "metadata[qts_plan_key]": plan.key,
        "metadata[qts_billing_cycle]": cycle,
        "metadata[qts_catalog_version]": catalogVersion,
      };
      for (const currency of extraCurrencies) values[`currency_options[${currency}][unit_amount]`] = String(amounts[currency]);
      const amountKey = [baseCurrency, ...extraCurrencies].map((currency) => amounts[currency]).join("-");
      price = await stripeRequest("POST", "/prices", values, `qts-price-${catalogVersion}-${plan.key}-${cycle}-${amountKey}`);
    }
    const envKey = `STRIPE_${plan.key.replaceAll("-", "_").toUpperCase()}_${cycle.toUpperCase()}_PRICE_ID`;
    output[envKey] = price.id;
    const currencyAmounts = Object.fromEntries(extraCurrencies.map((currency) => [currency, amounts[currency]]));
    seed.push({ plan: plan.key, cycle, priceId: price.id, amountMinor: amounts[baseCurrency], currencyAmounts });
  }
}

if (archiveLegacy) {
  for (const product of listedProducts.data) {
    // Only ever our own products (qts_plan_key set) from an older catalog version.
    if (product.metadata?.qts_plan_key && product.metadata?.qts_catalog_version !== catalogVersion) {
      await stripeRequest("POST", `/products/${product.id}`, { active: "false" }, `qts-archive-${product.id}`);
      process.stderr.write(`archived ${product.id} (${product.metadata.qts_plan_key}, ${product.metadata.qts_catalog_version ?? "no version"})\n`);
    }
  }
}

// stdout stays a flat env map: bootstrap-new-backend.ps1 uploads every key as a Supabase secret.
// Amounts and the seed SQL go to stderr for the operator.
process.stderr.write(`\n-- stripe_prices seed (${catalogVersion}, ${liveMode ? "LIVE" : "test"})\n`);
for (const row of seed) {
  process.stderr.write(`select public.configure_stripe_price('${row.plan}', '${row.cycle}', '${row.priceId}', ${row.amountMinor}, '${JSON.stringify(row.currencyAmounts)}'::jsonb);\n`);
}
process.stdout.write(JSON.stringify(output));
