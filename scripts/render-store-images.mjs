// Frames the raw captures from scripts/capture-store-images.mjs into the Chrome Web Store sizes
// (1280x800 screenshots, 440x280 and 1400x560 promo tiles) and copies the 128px store icon.
// Every image is an HTML template rendered by Playwright at the exact viewport, deviceScaleFactor 1.
// Run: node scripts/capture-store-images.mjs && node scripts/render-store-images.mjs
import { copyFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const root = resolve(import.meta.dirname, "..");
const outPath = resolve(root, "artifacts/chrome-web-store-images");
// Inlined as data URIs: a page built with setContent (about:blank) cannot load file:// assets.
const dataUri = async (path, type) => `data:${type};base64,${(await readFile(path)).toString("base64")}`;
const rawCache = new Map();
for (const name of ["bar-markers", "popup-host", "popup", "session-summary", "error-monitor", "dark-prod-menu"]) rawCache.set(name, await dataUri(resolve(outPath, "raw", `${name}.png`), "image/png"));
const raw = (name) => rawCache.get(name);
const fontCache = new Map();
for (const [pkg, file] of [["bricolage-grotesque", "bricolage-grotesque-latin-wght-normal.woff2"], ["inter-tight", "inter-tight-latin-wght-normal.woff2"]]) fontCache.set(file, await dataUri(resolve(root, "node_modules/@fontsource-variable", pkg, "files", file), "font/woff2"));
const font = (_pkg, file) => fontCache.get(file);
const logo = await dataUri(resolve(root, "apps/landing/public/qa-toolbar-sandbox-logo.svg"), "image/svg+xml");
const logoDark = await dataUri(resolve(root, "apps/landing/public/qa-toolbar-sandbox-logo-dark.svg"), "image/svg+xml");

// LP palette (apps/landing/src/styles/tokens.css): navy band, sand accent, ivory text.
const base = `
@font-face{font-family:"Bricolage";src:url("${font("bricolage-grotesque", "bricolage-grotesque-latin-wght-normal.woff2")}") format("woff2");font-weight:200 800}
@font-face{font-family:"Inter Tight";src:url("${font("inter-tight", "inter-tight-latin-wght-normal.woff2")}") format("woff2");font-weight:100 900}
*{box-sizing:border-box;margin:0}html,body{width:100%;height:100%;overflow:hidden}
body{background:#0a1428;color:#f4ebdd;font-family:"Inter Tight",system-ui,sans-serif}
.head{font-family:"Bricolage",sans-serif;font-weight:700;letter-spacing:-.02em}
.sand{color:#f5bb37}`;

const screenshots = [
  { file: "01-barra-stage-marcadores", img: "bar-markers", caption: "Saiba sempre em qual ambiente você está", sub: "Barra na cor do ambiente e marcadores de Pass e Fail na própria tela" },
  { file: "02-popup-configurar-site", img: "popup-host", popup: "popup", caption: "Configure o site em 1 clique", sub: "Escolha STAGE, PROD ou QA e a barra aparece nesse endereço" },
  { file: "03-sessao-de-teste-resumo", img: "session-summary", caption: "Sessão de teste com resumo pronto", sub: "Pass, Fail e os erros HTTP vistos durante o teste, num só lugar" },
  { file: "04-monitor-de-erros", img: "error-monitor", caption: "Veja o erro 500 sem abrir o DevTools", sub: "O Monitor de erros lista as requisições que falharam na página" },
  { file: "05-tema-escuro-prod", img: "dark-prod-menu", caption: "Em PROD, a barra fica vermelha", sub: "Menu de ferramentas no tema escuro, com as essenciais a um clique" },
];

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
async function render(html, width, height, name) {
  await page.setViewportSize({ width, height });
  await page.setContent(html, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: resolve(outPath, name), clip: { x: 0, y: 0, width, height } });
  console.log(`[store-images] ${name}`);
}

for (const shot of screenshots) {
  const popup = shot.popup
    ? `<img src="${raw(shot.popup)}" style="position:absolute;right:56px;top:6px;border-radius:10px;box-shadow:0 18px 50px rgba(5,10,23,.45),0 0 0 1px rgba(15,26,46,.18)">`
    : "";
  await render(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${base}
    .band{height:80px;display:flex;align-items:center;gap:18px;padding:0 32px;background:#0a1428}
    .band img{width:56px;height:56px}.band h1{font-size:30px;line-height:1.1}.band p{font-size:16px;color:#b3bdd1;margin-top:3px}
    .shot{position:relative;width:1280px;height:720px}.shot>img{display:block}
  </style></head><body>
    <div class="band"><img src="${logoDark}" alt=""><div><h1 class="head">${shot.caption}</h1><p>${shot.sub}</p></div></div>
    <div class="shot"><img src="${raw(shot.img)}" width="1280" height="720">${popup}</div>
  </body></html>`, 1280, 800, `${shot.file}.png`);
}

await render(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${base}
  body{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;background:radial-gradient(120% 90% at 50% 0%,#12203a 0%,#0a1428 70%)}
  .chip{width:132px;height:106px;border-radius:20px;background:#fbf4e6;display:grid;place-items:center;box-shadow:0 10px 28px rgba(0,0,0,.35)}
  .chip img{width:118px;height:118px}h1{font-size:34px;line-height:1;margin-top:6px}p{font-size:17px;color:#f4ebdd;max-width:380px;line-height:1.25}
</style></head><body><div class="chip"><img src="${logo}" alt=""></div><h1 class="head">QA Toolbar <span class="sand">Sandbox</span></h1><p>Teste qualquer site e mostre o que quebrou</p></body></html>`, 440, 280, "promo-small-440x280.png");

await render(`<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><style>${base}
  body{display:flex;align-items:center;gap:56px;padding:0 120px;background:radial-gradient(90% 120% at 20% 50%,#12203a 0%,#0a1428 65%)}
  .chip{width:340px;height:300px;border-radius:44px;background:#fbf4e6;display:grid;place-items:center;flex:none;box-shadow:0 24px 60px rgba(0,0,0,.4)}
  .chip img{width:320px;height:320px}h1{font-size:84px;line-height:.98}p{font-size:34px;color:#f4ebdd;margin-top:22px;line-height:1.2}
</style></head><body><div class="chip"><img src="${logo}" alt=""></div><div><h1 class="head">QA Toolbar<br><span class="sand">Sandbox</span></h1><p>Teste qualquer site e mostre o que quebrou</p></div></body></html>`, 1400, 560, "marquee-1400x560.png");

// LP screenshots for other uses (not store listing). Live site by default; pass --lp-url=http://127.0.0.1:4173 for a local vite preview.
const lpUrl = (process.argv.find((arg) => arg.startsWith("--lp-url="))?.slice(9) || "https://qatoolbarsandbox.web.app").replace(/\/+$/, "");
const lp = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1, colorScheme: "light", locale: "pt-BR", reducedMotion: "reduce" });
const lpErrors = [];
lp.on("console", (message) => { if (message.type() === "error") lpErrors.push(message.text()); });
lp.on("pageerror", (error) => lpErrors.push(error.message));
await lp.goto(`${lpUrl}/`, { waitUntil: "networkidle" });
for (const [section, name] of [["hero", "lp-hero.png"], ["como-funciona", "lp-como-funciona.png"], ["planos", "lp-planos.png"]]) {
  await lp.locator(`#${section}`).evaluate((node) => window.scrollTo(0, node.getBoundingClientRect().top + window.scrollY - (node.id === "hero" ? node.getBoundingClientRect().top + window.scrollY : 72)));
  await lp.waitForTimeout(1_200);
  await lp.screenshot({ path: resolve(outPath, name) });
  console.log(`[store-images] ${name}`);
}
console.log(`[store-images] LP console errors: ${lpErrors.length ? lpErrors.join(" | ") : "none"}`);

// Store icon rule: 96x96 artwork inside 16px of transparent padding. The packaged icon-128.png fills
// about 114px wide, so the store version is rendered from the vector logo (whose own margin is ~6%) so the visible artwork lands inside 16..112.
await copyFile(resolve(root, "apps/extension/icons/icon-128.png"), resolve(outPath, "icon-128-extension-original.png"));
const iconPage = await browser.newPage({ viewport: { width: 128, height: 128 }, deviceScaleFactor: 1 });
await iconPage.setContent(`<body style="margin:0;background:transparent"><img src="${logo}" style="position:absolute;left:11px;top:11px;width:106px;height:106px;object-fit:contain"></body>`, { waitUntil: "load" });
await iconPage.screenshot({ path: resolve(outPath, "icon-128.png"), omitBackground: true });
console.log("[store-images] icon-128.png (vector logo in a 96px box) + icon-128-extension-original.png");
await browser.close();
