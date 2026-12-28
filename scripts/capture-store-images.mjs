// Manual capture of the Chrome Web Store listing images (not part of CI).
// Loads the REAL unpacked extension (apps/extension, no [TESTE] badge) in a disposable Chrome
// profile, answers the Edge Functions with the same mocks as scripts/smoke-extension.mjs (no real
// backend, no real credentials) and points the bar at a fictional local store page.
// Output: artifacts/chrome-web-store-images/raw/*.png (1280x720 real captures + popup), which
// scripts/render-store-images.mjs then frames into the final 1280x800 listing screenshots.
import { webcrypto } from "node:crypto";
import { existsSync } from "node:fs";
import { mkdir, readFile, rm } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const root = resolve(import.meta.dirname, "..");
const extensionPath = resolve(root, "apps/extension");
const profilePath = resolve(root, "artifacts/chrome-store-images-profile");
const rawPath = resolve(root, "artifacts/chrome-web-store-images/raw");
const trace = (label) => console.log(`[store-images] ${label}`);

async function readEnvValue(path, key) {
  if (!existsSync(path)) return undefined;
  for (const line of (await readFile(path, "utf8")).split(/\r?\n/)) {
    const trimmed = line.trim();
    if (trimmed.startsWith(`${key}=`)) return trimmed.slice(key.length + 1);
  }
  return undefined;
}
const jwk = process.env.ACCESS_TOKEN_PRIVATE_KEY_JWK || await readEnvValue(resolve(root, ".env"), "ACCESS_TOKEN_PRIVATE_KEY_JWK");
if (!jwk) throw new Error("Missing ACCESS_TOKEN_PRIVATE_KEY_JWK (same requirement as npm run test:chrome).");
const signingKey = await webcrypto.subtle.importKey("jwk", JSON.parse(jwk), { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
async function signMockAccessToken(payload) {
  const encoded = Buffer.from(JSON.stringify({ ...payload, exp: Math.floor(Date.now() / 1_000) + 3_600 })).toString("base64url");
  const signature = await webcrypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, signingKey, new TextEncoder().encode(encoded));
  return `${encoded}.${Buffer.from(signature).toString("base64url")}`;
}

const STAGE_HOST = "stg.loja-exemplo.test";
const PROD_HOST = "www.loja-exemplo.test";
const NEW_HOST = "qa.loja-exemplo.test";

function storePage(host) {
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Loja Exemplo | Checkout</title>
<style>
*{box-sizing:border-box}body{margin:0;font:15px/1.5 "Segoe UI",system-ui,sans-serif;background:#f4f5f7;color:#1c2233}
header{background:#fff;border-bottom:1px solid #e3e6ec;padding:18px 48px;display:flex;align-items:center;gap:28px;margin-top:${host === NEW_HOST ? 0 : 38}px}
.logo{font-weight:800;font-size:20px;color:#7a2e0e;letter-spacing:-.3px}.logo span{color:#d9822b}
nav{display:flex;gap:22px;color:#4a5268;font-size:14px}.cart{margin-left:auto;font-size:14px;color:#4a5268}
.steps{display:flex;gap:10px;padding:18px 48px 0;font-size:13px;color:#6b7387}.steps b{color:#1c2233}
main{display:grid;grid-template-columns:1fr 360px;gap:28px;padding:16px 48px 40px}
.card{background:#fff;border:1px solid #e3e6ec;border-radius:12px;padding:22px 24px}
h1{font-size:22px;margin:0 0 14px}h2{font-size:16px;margin:0 0 14px}
.row{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:12px}
label{display:grid;gap:5px;font-size:13px;color:#4a5268}input,select{font:inherit;padding:10px 12px;border:1px solid #cfd4de;border-radius:8px;background:#fff;color:#1c2233}
.ship{display:flex;gap:10px;align-items:end}.ship label{flex:1}
button{font:inherit;font-weight:600;border-radius:8px;padding:10px 16px;border:1px solid #cfd4de;background:#fff;cursor:pointer}
.primary{background:#7a2e0e;border-color:#7a2e0e;color:#fff;width:100%;padding:13px;font-size:16px;margin-top:14px}
.item{display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1px solid #eef0f4}
.thumb{width:48px;height:48px;border-radius:8px;flex:none}.item div{flex:1}.item small{color:#6b7387}
.total{display:flex;justify-content:space-between;padding:6px 0;color:#4a5268}.total.big{font-weight:700;font-size:18px;color:#1c2233;border-top:1px solid #eef0f4;margin-top:6px;padding-top:12px}
.msg{margin-top:10px;font-size:13px;color:#b42318;min-height:20px}
.coupon{display:flex;gap:8px;margin-top:12px}.coupon input{flex:1}
</style></head><body>
<header><div class="logo">Loja<span>Exemplo</span></div><nav><span>Cafés</span><span>Acessórios</span><span>Assinatura</span></nav><div class="cart">Carrinho (3)</div></header>
<div class="steps"><span>Carrinho</span>›<b>Entrega</b>›<span>Pagamento</span>›<span>Confirmação</span></div>
<main>
<section class="card"><h1>Endereço de entrega</h1>
<div class="row"><label>Nome completo<input id="nome" value="Marina Souza"></label><label>E-mail<input id="email" value="marina.souza@example.com"></label></div>
<div class="row"><label>Endereço<input value="Rua das Palmeiras, 120"></label><label>Cidade<input value="Campinas"></label></div>
<div class="ship"><label>CEP<input id="cep" value="13010-000"></label><button id="calcFrete" type="button">Calcular frete</button></div>
<div class="msg" id="freteMsg"></div>
<h2 style="margin-top:18px">Forma de envio</h2>
<label><select><option>Expressa (2 dias úteis)</option><option>Econômica (6 dias úteis)</option></select></label>
</section>
<aside class="card"><h2>Resumo do pedido</h2>
<div class="item"><span class="thumb" style="background:#a0522d"></span><div>Café especial 500 g<br><small>Qtd. 2</small></div>R$ 89,80</div>
<div class="item"><span class="thumb" style="background:#5b7c99"></span><div>Moedor manual<br><small>Qtd. 1</small></div>R$ 149,00</div>
<div class="coupon"><input id="cupom" value="BEMVINDO10"><button type="button" id="aplicar">Aplicar</button></div>
<div class="total"><span>Subtotal</span><span>R$ 238,80</span></div>
<div class="total"><span>Frete</span><span id="freteValor">a calcular</span></div>
<div class="total big"><span>Total</span><span>R$ 238,80</span></div>
<button class="primary" id="finalizar" type="button">Finalizar compra</button>
</aside></main>
<script>
calcFrete.onclick=async()=>{const r=await fetch('/api/frete?cep='+encodeURIComponent(cep.value),{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({cep:cep.value,itens:3})});freteMsg.textContent=r.ok?'':'Não foi possível calcular o frete agora.';};
aplicar.onclick=()=>fetch('/api/cupom',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({codigo:cupom.value})});
</script></body></html>`;
}

await rm(profilePath, { recursive: true, force: true });
await mkdir(rawPath, { recursive: true });

const context = await chromium.launchPersistentContext(profilePath, {
  headless: false,
  args: [`--disable-extensions-except=${extensionPath}`, `--load-extension=${extensionPath}`, "--window-position=20,20", "--no-first-run", "--lang=pt-BR"],
  locale: "pt-BR",
  viewport: { width: 1280, height: 720 },
  deviceScaleFactor: 1,
});
context.setDefaultTimeout(15_000);
const errors = [];

const fakeSession = { accessToken: "test-access-token-with-more-than-twenty-characters", refreshToken: "test-refresh-token", expiresAt: Math.floor(Date.now() / 1_000) + 3_600, user: { id: "00000000-0000-4000-8000-000000000001", email: "demo@example.com" } };
await context.route("https://xhusvkylbouwtpcevgri.supabase.co/functions/v1/**", async (route) => {
  const name = new URL(route.request().url()).pathname.split("/").pop();
  if (name === "auth-sign-in" || name === "auth-refresh") return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify(fakeSession) });
  if (name === "access-status") {
    const plan = { key: "release-manager", name: "Release Manager" };
    const features = { "characterCounter.enabled": true, "multiClick.enabled": true, "inputLab.enabled": true, "fakerFill.enabled": true, "macroStudio.enabled": true, "keyView.enabled": true, "elementCapture.enabled": true, "stepsRecorder.enabled": true, "clearSiteData.enabled": true, "jsonStudio.enabled": true, "breakpointViewer.enabled": true, "multiTester.enabled": true, "recording.mp4": true, "recording.gif": true };
    const token = await signMockAccessToken({ active: true, plan, features });
    return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ active: true, plan, source: "manual", expiresAt: null, features, token, checkedAt: new Date().toISOString() }) });
  }
  if (name === "legal-registration") return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ available: true, status: "payment_pending", softwareName: "QA Toolbar Sandbox", holderName: "", protocolNumber: null, protocolDate: null, registrationNumber: null, grantDate: null, publicQueryUrl: null, publicNotice: null, updatedAt: new Date().toISOString() }) });
  return route.fulfill({ status: 404, contentType: "application/json", body: JSON.stringify({ error: "not_found" }) });
});
for (const host of [STAGE_HOST, PROD_HOST, NEW_HOST]) {
  await context.route(`https://${host}/**`, (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/api/frete") return route.fulfill({ status: 500, contentType: "application/json", body: JSON.stringify({ error: "internal_error", message: "Timeout ao consultar transportadora" }) });
    if (path === "/api/cupom") return route.fulfill({ status: 422, contentType: "application/json", body: JSON.stringify({ error: "coupon_expired" }) });
    if (path.startsWith("/api/")) return route.fulfill({ status: 404, body: "" });
    return route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: storePage(host) });
  });
}

const watch = (page, label) => {
  page.on("console", (message) => { if (message.type() === "error" && !/Failed to load resource/.test(message.text())) errors.push(`${label}: ${message.text()}`); });
  page.on("pageerror", (error) => errors.push(`${label}: ${error.message}`));
};
async function openStore(host, { expectBar = true } = {}, path = "/checkout") {
  const page = await context.newPage();
  watch(page, host);
  await page.goto(`https://${host}${path}`, { waitUntil: "domcontentloaded" });
  if (expectBar) await page.locator("#qts-toolbar-host").waitFor({ state: "attached" });
  // Lets the bar finish its mount transition (entrance motion) before a capture.
  await page.waitForTimeout(1_500);
  return page;
}
const shot = (page, name) => page.screenshot({ path: resolve(rawPath, `${name}.png`), fullPage: false });

try {
  let worker = context.serviceWorkers()[0];
  if (!worker) worker = await context.waitForEvent("serviceworker", { timeout: 15_000 });
  worker.on("console", (message) => { if (message.type() === "error") errors.push(`worker: ${message.text()}`); });
  const extensionId = new URL(worker.url()).host;
  await new Promise((done) => setTimeout(done, 2_000)); // fresh install opens the demo-site tab asynchronously
  for (const page of context.pages()) await page.close().catch(() => {});

  const options = await context.newPage();
  watch(options, "options");
  await options.goto(`chrome-extension://${extensionId}/src/options/options.html?tab=account#login`);
  await options.evaluate(async () => {
    const current = (await chrome.storage.local.get("qtsUiStateV1")).qtsUiStateV1 || {};
    await chrome.storage.local.set({ qtsUiStateV1: { ...current, usageProfilePromptSeen: true } });
  });
  await options.locator("#loginEmail").fill("demo@example.com");
  await options.locator("#loginPassword").fill("safe-test-password");
  await options.locator("#loginForm button[type=submit]").click();
  await options.locator('.protectedNav[data-tab="workspace"]:not(:disabled)').waitFor({ timeout: 30_000 });
  await options.locator("#settingsTourSkip").click({ force: true, timeout: 2_000 }).catch(() => {});
  trace("authenticated (mocked backend)");

  // 2. Popup on a site that is not saved yet: the real popup page, fed the tab URL the same way
  // smoke-extension.mjs does (Playwright cannot open Chrome's native action popup).
  const popupHost = await openStore(NEW_HOST, { expectBar: false }); // unsaved site: no bar yet
  await shot(popupHost, "popup-host");
  const popup = await context.newPage();
  watch(popup, "popup");
  await popup.setViewportSize({ width: 390, height: 720 });
  await popup.goto(`chrome-extension://${extensionId}/src/popup/popup.html?sourceUrl=${encodeURIComponent(`https://${NEW_HOST}/checkout`)}`);
  await popup.locator("#urlForm").waitFor({ state: "visible" });
  await popup.waitForTimeout(500);
  await popup.locator("body").screenshot({ path: resolve(rawPath, "popup.png") });
  await popup.close();
  await popupHost.close();
  trace("popup captured");

  await options.evaluate(async ({ stage, prod }) => {
    const workspace = await window.QTS_STORAGE.getWorkspace();
    workspace.clients.push({ id: "shot-client", name: "Loja Exemplo", abbreviation: "LE", logoUrl: "", showLabel: true, active: true });
    workspace.projects.push({ id: "shot-project", clientId: "shot-client", name: "Site", abbreviation: "SI", logoUrl: "", showLabel: true, active: true });
    workspace.products.push({ id: "shot-product", projectId: "shot-project", name: "Checkout", abbreviation: "CK", logoUrl: "", showLabel: true, active: true });
    workspace.environments.push({ id: "shot-stage", name: "STAGE", color: "#2563eb", active: true });
    workspace.environments.push({ id: "shot-prod", name: "PROD", color: "#dc2626", active: true });
    workspace.urlBindings.push({ id: "shot-url-stage", productId: "shot-product", productIds: ["shot-product"], environmentIds: ["shot-stage"], patterns: [`*://${stage}/*`], primaryUrl: `https://${stage}/`, active: true });
    workspace.urlBindings.push({ id: "shot-url-prod", productId: "shot-product", productIds: ["shot-product"], environmentIds: ["shot-prod"], patterns: [`*://${prod}/*`], primaryUrl: `https://${prod}/`, active: true });
    workspace.preferences = { ...workspace.preferences, appearanceTheme: "light" };
    await window.QTS_STORAGE.saveWorkspace(workspace);
  }, { stage: STAGE_HOST, prod: PROD_HOST });
  trace("workspace seeded (Loja Exemplo, STAGE blue, PROD red)");

  // 1. Bar on STAGE with Pass/Fail markers placed on the page.
  const stage = await openStore(STAGE_HOST);
  await stage.locator("#passButton").click();
  await stage.mouse.click(420, 300);
  await stage.locator("#failButton").click();
  await stage.mouse.click(792, 436);
  await stage.mouse.move(1000, 700);
  await stage.waitForTimeout(800);
  await shot(stage, "bar-markers");
  trace("bar with markers captured");

  // 4. Error monitor with the 500 the page really received (and the 422 of the coupon).
  await stage.locator("#calcFrete").click({ force: true });
  await stage.locator("#aplicar").click({ force: true });
  await stage.waitForTimeout(1_000);
  await stage.locator("#toolsButton").click();
  await stage.locator("#toolsMenu.isOpen").waitFor();
  await stage.waitForTimeout(400);
  await shot(stage, "tools-menu");
  await stage.locator("#errorMonitorMenuItem").click();
  await stage.locator(".qts-drawer").waitFor();
  await stage.waitForTimeout(800);
  await shot(stage, "error-monitor");
  await stage.locator("#drawerClose").click();
  await stage.close();
  trace("tools menu + error monitor captured");

  // 3. Test session: start with an item ID, Pass, Pass, Fail, one HTTP error during the session.
  const session = await openStore(STAGE_HOST);
  await session.locator("#toolsButton").click();
  if (await session.locator("#toolsAdvancedToggle").getAttribute("aria-expanded") !== "true") await session.locator("#toolsAdvancedToggle").click();
  await session.locator("#testSessionMenuItem").click();
  await session.locator("[data-session-item-id]").fill("47257");
  await session.locator("[data-session-item-id]").press("Enter");
  await session.locator("#testSessionBar:not(.isHidden)").waitFor();
  for (const status of ["pass", "pass", "fail"]) {
    await session.locator("#toolsButton").click();
    await session.locator("#statusMenuItem").click();
    await session.locator(`#qts-test-status-modal [data-status="${status}"]`).click();
    await session.locator("#qts-test-status-modal").waitFor({ state: "detached", timeout: 5_000 }).catch(() => {});
  }
  await session.locator("#calcFrete").click({ force: true });
  // Long enough for a readable elapsed time in the summary, not a 00:01 placeholder look.
  await session.waitForTimeout(5_000);
  await session.locator("#testSessionFinishButton").click();
  const summary = session.locator(".qts-drawer:has([data-session-scenario])");
  await summary.locator("[data-session-scenario]").fill("Checkout com cupom expirado");
  await summary.locator("[data-session-notes]").fill("Frete não calcula: POST /api/frete devolve 500.");
  // Show the counts (Pass 2, Fail 1) and the HTTP error together instead of the notes field.
  await summary.locator("[data-session-status-counts]").evaluate((node) => { node.getRootNode().activeElement?.blur(); node.scrollIntoView({ block: "start" }); });
  await session.waitForTimeout(500);
  await shot(session, "session-summary");
  await summary.locator("[data-session-report]").click();
  await session.locator(".qts-drawer:has([data-report-title])").locator("[data-report-title]").waitFor();
  await session.waitForTimeout(600);
  await shot(session, "report");
  await session.close();
  trace("session summary + report captured");

  // 5. Dark theme + PROD.
  await options.evaluate(async () => {
    const workspace = await window.QTS_STORAGE.getWorkspace();
    workspace.preferences = { ...workspace.preferences, appearanceTheme: "dark" };
    await window.QTS_STORAGE.saveWorkspace(workspace);
  });
  const prod = await openStore(PROD_HOST);
  await prod.locator("#toolsButton").click();
  await prod.locator("#toolsMenu.isOpen").waitFor();
  if (await prod.locator("#toolsAdvancedToggle").getAttribute("aria-expanded") === "true") await prod.locator("#toolsAdvancedToggle").click();
  await prod.waitForTimeout(400);
  await shot(prod, "dark-prod-menu");
  await prod.keyboard.press("Escape");
  await prod.mouse.click(1000, 700);
  await prod.waitForTimeout(400);
  await shot(prod, "dark-prod");
  await prod.close();
  trace("dark PROD captured");
} finally {
  console.log(`[store-images] console/worker errors: ${errors.length ? `\n  ${errors.join("\n  ")}` : "none"}`);
  await context.close().catch(() => {});
  await rm(profilePath, { recursive: true, force: true }).catch(() => {});
}
