const { getWorkspace, saveWorkspace } = window.QTS_STORAGE;
// The locked demo product and environment exist only for the tutorial site.
const DEMO_PRODUCT_ID = "qts-demo-product";
const DEMO_ENVIRONMENT_ID = "qts-demo-env";
// One click per environment (usability round 2026-12-28: setting up STAGE/PROD took 19 clicks
// through Configurações). The user's own environments are offered after these.
const QUICK_ENVIRONMENTS = [{ name: "STAGE", color: "#ca8a04" }, { name: "PROD", color: "#dc2626" }, { name: "QA", color: "#16a34a" }];
const OTHER_ENVIRONMENT_COLOR = "#2563eb";
const NEW_PRODUCT = "__new__";
const el = Object.fromEntries([...document.querySelectorAll("[id]")].map((node) => [node.id, node]));
let workspace;
let sourceUrl;
let sourceTabId;
let guessedProductName = "";
let popupLocale = "pt-BR";
const POPUP_TRANSLATIONS = {
  es: {
    "Abrir configurações":"Abrir configuración","Buscar atualizações":"Buscar actualizaciones","Buscando atualizações…":"Buscando actualizaciones…","Atualização encontrada. Reiniciando…":"Actualización encontrada. Reiniciando…","Você já está na versão mais recente.":"Ya tienes la versión más reciente.","Muitas verificações seguidas. Tente em alguns minutos.":"Demasiadas verificaciones seguidas. Inténtalo en unos minutos.","Não foi possível buscar atualizações.":"No se pudo buscar actualizaciones.","Lendo a aba atual…":"Leyendo la pestaña actual…","Entre para salvar este site":"Inicia sesión para guardar este sitio","Com a conta ativa, a barra reconhece os sites que você salvar.":"Con la cuenta activa, la barra reconoce los sitios que guardes.","Entrar":"Entrar","Este site é:":"Este sitio es:","+ Outro nome":"+ Otro nombre","Nome do ambiente":"Nombre del entorno","Ex.: HML, DEV, Beta":"Ej.: HML, DEV, Beta","Salvar":"Guardar","Produto:":"Producto:","novo":"nuevo","Novo produto: {name}":"Producto nuevo: {name}","Meus sites":"Mis sitios","Já salvo como {env}. Escolha outro nome para mudar.":"Ya guardado como {env}. Elige otro nombre para cambiarlo.","Salvo como {env}.":"Guardado como {env}.","A página vai recarregar com a barra.":"La página se recargará con la barra.","Digite o nome do ambiente.":"Escribe el nombre del entorno.","Não foi possível salvar. Tente de novo.":"No se pudo guardar. Inténtalo de nuevo.","URL da aba ativa":"URL de la pestaña activa","Esta URL contém query ou hash. Eles serão removidos por segurança.":"Esta URL contiene query o hash. Se eliminarán por seguridad.","Manter query e hash mesmo assim":"Mantener query y hash","Produto":"Producto","Ambientes":"Entornos","Nome ou descrição (opcional)":"Nombre o descripción (opcional)","Regra de correspondência":"Regla de coincidencia","Exata":"Exacta","Esta rota e abaixo":"Esta ruta y las inferiores","Domínio inteiro":"Dominio completo","Exibir como":"Mostrar como","URL completa":"URL completa","Somente caminho":"Solo ruta","Padrão salvo":"Patrón guardado","Exibição":"Visualización","Salvar com estas opções":"Guardar con estas opciones","Avançado":"Avanzado","demonstração":"demostración","Selecione o produto":"Selecciona el producto","Selecione produto e pelo menos um ambiente.":"Selecciona un producto y al menos un entorno.","URL salva. A toolbar reconhecerá este ambiente ao recarregar a aba.":"URL guardada. La barra reconocerá este entorno al recargar la pestaña.","Esta página do navegador não pode ser salva.":"Esta página del navegador no se puede guardar.","Esta URL já está ligada a outro produto ou ambiente. Mude em Configurações.":"Esta URL ya está vinculada a otro producto o entorno. Cámbialo en Configuración.","Não foi possível ler seus dados:":"No se pudieron leer tus datos:",
  },
  en: {
    "Abrir configurações":"Open settings","Buscar atualizações":"Check for updates","Buscando atualizações…":"Checking for updates…","Atualização encontrada. Reiniciando…":"Update found. Restarting…","Você já está na versão mais recente.":"You already have the latest version.","Muitas verificações seguidas. Tente em alguns minutos.":"Too many checks in a row. Try again in a few minutes.","Não foi possível buscar atualizações.":"Could not check for updates.","Lendo a aba atual…":"Reading the active tab…","Entre para salvar este site":"Sign in to save this site","Com a conta ativa, a barra reconhece os sites que você salvar.":"With an active account, the bar recognizes the sites you save.","Entrar":"Sign in","Este site é:":"This site is:","+ Outro nome":"+ Other name","Nome do ambiente":"Environment name","Ex.: HML, DEV, Beta":"E.g. HML, DEV, Beta","Salvar":"Save","Produto:":"Product:","novo":"new","Novo produto: {name}":"New product: {name}","Meus sites":"My sites","Já salvo como {env}. Escolha outro nome para mudar.":"Already saved as {env}. Pick another name to change it.","Salvo como {env}.":"Saved as {env}.","A página vai recarregar com a barra.":"The page will reload with the bar.","Digite o nome do ambiente.":"Type the environment name.","Não foi possível salvar. Tente de novo.":"Could not save. Try again.","URL da aba ativa":"Active tab URL","Esta URL contém query ou hash. Eles serão removidos por segurança.":"This URL contains a query or hash. They will be removed for safety.","Manter query e hash mesmo assim":"Keep query and hash","Produto":"Product","Ambientes":"Environments","Nome ou descrição (opcional)":"Name or description (optional)","Regra de correspondência":"Matching rule","Exata":"Exact","Esta rota e abaixo":"This route and below","Domínio inteiro":"Entire domain","Exibir como":"Display as","URL completa":"Full URL","Somente caminho":"Path only","Padrão salvo":"Saved pattern","Exibição":"Display","Salvar com estas opções":"Save with these options","Avançado":"Advanced","demonstração":"demo","Selecione o produto":"Select the product","Selecione produto e pelo menos um ambiente.":"Select a product and at least one environment.","URL salva. A toolbar reconhecerá este ambiente ao recarregar a aba.":"URL saved. The toolbar will recognize this environment after the tab reloads.","Esta página do navegador não pode ser salva.":"This browser page cannot be saved.","Esta URL já está ligada a outro produto ou ambiente. Mude em Configurações.":"This URL is already linked to another product or environment. Change it in Settings.","Não foi possível ler seus dados:":"Could not read your data:",
  },
};
function localizePopup(language) {
  const locale = language === "en" ? "en" : language === "es" ? "es" : "pt-BR";
  popupLocale = locale;
  document.documentElement.lang = locale;
  const translations = POPUP_TRANSLATIONS[locale];
  if (!translations) return;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
  let node = walker.currentNode;
  while (node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const value = node.nodeValue.trim();
      if (translations[value]) node.nodeValue = node.nodeValue.replace(value, translations[value]);
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      for (const attribute of ["aria-label","placeholder","title"]) {
        const value = node.getAttribute?.(attribute);
        if (translations[value]) node.setAttribute(attribute, translations[value]);
      }
    }
    node = walker.nextNode();
  }
}
const tr = (value, replacements = {}) => Object.entries(replacements).reduce((text, [key, replacement]) => text.replaceAll(`{${key}}`, replacement), POPUP_TRANSLATIONS[popupLocale]?.[value] || value);
const opt = (value, text) => Object.assign(document.createElement("option"), { value, textContent: text });
const value = (id) => el[id]?.value || "";
const uid = (prefix) => `${prefix}_${crypto.randomUUID()}`;
const sameName = (left, right) => String(left || "").trim().toLocaleLowerCase() === String(right || "").trim().toLocaleLowerCase();
const hostOfPattern = (pattern) => String(pattern).match(/^[^:]+:\/\/([^/]+)/)?.[1] || "";
// "stg.uzzipay.com.br" -> "uzzipay.com.br", so the STAGE and PROD hosts of one site land in the
// same product. Hosts that would lose their last dot ("dev.to") keep their full name.
const ENVIRONMENT_PREFIX = /^(?:www|stg|stage|staging|hml|homolog|homologacao|qa|dev|develop|test|testing|beta|uat|preprod|pre-prod|sandbox|prod|production)[.-]/i;
function productNameFor(host) {
  const stripped = host.replace(ENVIRONMENT_PREFIX, "");
  return stripped.includes(".") ? stripped : host;
}
function matchesSource(pattern) {
  try { return new RegExp(`^${pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*")}$`, "i").test(sourceUrl); } catch { return false; }
}
// Same lookup order as toolbar.js findActiveEnvironment: the first active binding that matches wins.
const matchingBindings = () => workspace.urlBindings.filter((binding) => binding.active !== false && binding.patterns?.some(matchesSource));
const environmentName = (id) => workspace.environments.find((item) => item.id === id)?.name || "";
const safeUrl = () => {
  const url = new URL(sourceUrl);
  if (!el.keepSensitive.checked) { url.search = ""; url.hash = ""; }
  return url;
};
const patternFor = () => {
  const url = safeUrl();
  const mode = document.querySelector('input[name="mode"]:checked')?.value;
  if (mode === "domain") return `${url.origin}/*`;
  if (mode === "exact") return url.href;
  return `${url.href}*`;
};
function preview() {
  const url = safeUrl();
  el.patternPreview.textContent = patternFor();
  el.displayPreview.textContent = el.displayMode.value === "relative" ? `${url.pathname || "/"}${url.search}${url.hash}` : url.href;
}
function showMessage(text, isError = false) {
  el.message.textContent = text;
  el.message.className = isError ? "message error" : "message";
}
// B-0016: only the environments of the binding that matches THIS URL start checked. The old code
// united every binding of the product, so a PROD URL came up with STAGE and PROD both checked.
function environments() {
  const productId = value("product");
  const related = new Set(matchingBindings().filter((binding) => binding.productId === productId).flatMap((binding) => binding.environmentIds || []));
  const items = workspace.environments.filter((item) => item.active !== false && (item.id !== DEMO_ENVIRONMENT_ID || related.has(item.id)));
  el.environments.replaceChildren(...items.map((item) => {
    const label = document.createElement("label");
    const input = Object.assign(document.createElement("input"), { type: "checkbox", name: "environment", value: item.id, checked: related.has(item.id) });
    label.append(input, document.createTextNode(item.name));
    return label;
  }));
}
function renderProductName() {
  const selected = value("product");
  el.productName.textContent = selected === NEW_PRODUCT || !selected
    ? `${guessedProductName} (${tr("novo")})`
    : workspace.products.find((item) => item.id === selected)?.name || guessedProductName;
}
// Products grouped by client. The demo product is never picked by default, and a site that matches
// no product of the user gets "Novo produto: <site>" instead of being filed under an unrelated one.
function products() {
  const items = workspace.products.filter((item) => item.active !== false);
  const own = items.filter((item) => item.id !== DEMO_PRODUCT_ID);
  const clientOf = (product) => {
    const project = workspace.projects.find((entry) => entry.id === product.projectId);
    return workspace.clients.find((entry) => entry.id === project?.clientId)?.name || "";
  };
  const groups = new Map();
  for (const product of own) {
    const client = clientOf(product);
    if (!groups.has(client)) groups.set(client, []);
    groups.get(client).push(product);
  }
  const nodes = [...groups].map(([client, list]) => {
    if (groups.size === 1 || !client) return list.map((item) => opt(item.id, item.name));
    const group = Object.assign(document.createElement("optgroup"), { label: client });
    group.append(...list.map((item) => opt(item.id, item.name)));
    return [group];
  }).flat();
  const demo = items.find((item) => item.id === DEMO_PRODUCT_ID);
  if (demo) nodes.push(opt(demo.id, `${demo.name} (${tr("demonstração")})`));
  el.product.replaceChildren(opt(NEW_PRODUCT, tr("Novo produto: {name}", { name: guessedProductName })), ...nodes);
  const current = matchingBindings()[0];
  const guessed = own.find((product) => sameName(product.name, guessedProductName))
    || own.find((product) => workspace.urlBindings.some((binding) => binding.productId === product.id && binding.patterns.some((pattern) => sameName(productNameFor(hostOfPattern(pattern)), guessedProductName))));
  el.product.value = current?.productId || guessed?.id || NEW_PRODUCT;
  renderProductName();
  environments();
}
function renderQuick() {
  const current = matchingBindings()[0];
  const currentNames = (current?.environmentIds || []).map(environmentName).filter(Boolean);
  const own = workspace.environments.filter((item) => item.active !== false && item.id !== DEMO_ENVIRONMENT_ID).map((item) => item.name);
  const names = [];
  for (const name of [...QUICK_ENVIRONMENTS.map((item) => item.name), ...own]) if (!names.some((known) => sameName(known, name))) names.push(name);
  el.quickEnvironments.replaceChildren(...names.map((name) => {
    const pressed = currentNames.some((known) => sameName(known, name));
    return Object.assign(document.createElement("button"), { type: "button", className: pressed ? "choice isCurrent" : "choice", textContent: name, ariaPressed: String(pressed), onclick: () => quickSave(name) });
  }));
  el.savedAs.hidden = !currentNames.length;
  el.savedAs.textContent = currentNames.length ? tr("Já salvo como {env}. Escolha outro nome para mudar.", { env: currentNames.join(", ") }) : "";
}
function ensureProduct() {
  const selected = value("product");
  if (selected && selected !== NEW_PRODUCT) return selected;
  let client = workspace.clients.find((item) => !item.locked);
  if (!client) {
    client = { id: uid("client"), name: tr("Meus sites") };
    workspace.clients.push(client);
  }
  let project = workspace.projects.find((item) => item.clientId === client.id);
  if (!project) {
    project = { id: uid("project"), clientId: client.id, name: client.name };
    workspace.projects.push(project);
  }
  const product = { id: uid("product"), projectId: project.id, name: guessedProductName };
  workspace.products.push(product);
  return product.id;
}
// One click saves the whole host (port included, so localhost:3000 and localhost:3001 differ) as
// that environment. The same host pattern is taken off any other binding first, so choosing PROD
// on a site saved as STAGE moves it instead of leaving both.
async function quickSave(rawName) {
  const name = String(rawName || "").trim();
  if (!name) { showMessage(tr("Digite o nome do ambiente."), true); el.otherName.focus(); return; }
  const url = new URL(sourceUrl);
  const pattern = `*://${url.host}/*`;
  const previous = structuredClone(workspace);
  try {
    const productId = ensureProduct();
    let environment = workspace.environments.find((item) => item.id !== DEMO_ENVIRONMENT_ID && sameName(item.name, name));
    if (!environment) {
      environment = { id: uid("environment"), name, color: QUICK_ENVIRONMENTS.find((item) => sameName(item.name, name))?.color || OTHER_ENVIRONMENT_COLOR, active: true };
      workspace.environments.push(environment);
    }
    environment.active = true;
    const wholeHost = new Set([pattern, `http://${url.host}/*`, `https://${url.host}/*`]);
    for (const binding of workspace.urlBindings) if (!binding.locked) binding.patterns = binding.patterns.filter((item) => !wholeHost.has(item));
    workspace.urlBindings.push({ id: uid("binding"), patterns: [pattern], productId, environmentIds: [environment.id], primaryUrl: `${url.origin}/`, displayMode: "full", label: "", active: true });
    workspace = await saveWorkspace(workspace);
  } catch {
    workspace = previous;
    showMessage(tr("Não foi possível salvar. Tente de novo."), true);
    return;
  }
  el.otherRow.hidden = true;
  el.otherToggle.setAttribute("aria-expanded", "false");
  el.otherName.value = "";
  products();
  renderQuick();
  showMessage(`${tr("Salvo como {env}.", { env: name })}${sourceTabId ? ` ${tr("A página vai recarregar com a barra.")}` : ""}`);
  el.quickEnvironments.querySelector(".isCurrent")?.focus();
  if (sourceTabId) await chrome.tabs.reload(sourceTabId);
}
el.product.addEventListener("change", () => { renderProductName(); environments(); });
el.otherToggle.addEventListener("click", () => {
  el.otherRow.hidden = !el.otherRow.hidden;
  el.otherToggle.setAttribute("aria-expanded", String(!el.otherRow.hidden));
  if (!el.otherRow.hidden) el.otherName.focus();
});
el.otherSave.addEventListener("click", () => quickSave(el.otherName.value));
// Enter inside the form would submit the advanced save; here it means "save this name".
el.otherName.addEventListener("keydown", (event) => {
  if (event.key !== "Enter") return;
  event.preventDefault();
  void quickSave(el.otherName.value);
});
el.keepSensitive.addEventListener("change", preview);
el.displayMode.addEventListener("change", preview);
document.querySelectorAll('input[name="mode"]').forEach((input) => input.addEventListener("change", preview));
el.login.addEventListener("click", () => chrome.runtime.sendMessage({ type: "qts:open-options", tab: "account" }));
el.settings.addEventListener("click", () => chrome.runtime.openOptionsPage());
// Busca a versão nova na Chrome Web Store e reinicia a extensão para aplicá-la.
el.checkUpdate.addEventListener("click", async () => {
  const version = `v${chrome.runtime.getManifest().version}`;
  el.checkUpdate.disabled = true;
  el.version.textContent = `${version} · ${tr("Buscando atualizações…")}`;
  try {
    const { status } = await chrome.runtime.requestUpdateCheck();
    if (status === "update_available") {
      el.version.textContent = `${version} · ${tr("Atualização encontrada. Reiniciando…")}`;
      // Short pause so the "Reiniciando" text is readable before the popup closes with the reload.
      setTimeout(() => chrome.runtime.reload(), 800);
      return;
    }
    el.version.textContent = `${version} · ${tr(status === "throttled" ? "Muitas verificações seguidas. Tente em alguns minutos." : "Você já está na versão mais recente.")}`;
  } catch {
    el.version.textContent = `${version} · ${tr("Não foi possível buscar atualizações.")}`;
  }
  el.checkUpdate.disabled = false;
});

el.urlForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const environmentIds = [...document.querySelectorAll('input[name="environment"]:checked')].map((input) => input.value);
  if (!value("product") || !environmentIds.length) {
    showMessage(tr("Selecione produto e pelo menos um ambiente."), true); return;
  }
  const pattern = patternFor();
  const duplicate = workspace.urlBindings.find((binding) => binding.patterns?.includes(pattern));
  if (duplicate && (duplicate.productId !== value("product") || !environmentIds.every((id) => duplicate.environmentIds.includes(id)))) {
    showMessage(tr("Esta URL já está ligada a outro produto ou ambiente. Mude em Configurações."), true); return;
  }
  const productId = ensureProduct();
  const sameScope = workspace.urlBindings.find((binding) => binding.productId === productId && [...binding.environmentIds].sort().join("|") === [...environmentIds].sort().join("|"));
  if (sameScope) {
    if (!sameScope.patterns.includes(pattern)) sameScope.patterns.push(pattern);
    sameScope.primaryUrl ||= safeUrl().href;
    sameScope.displayMode = el.displayMode.value;
    if (el.label.value.trim()) sameScope.label = el.label.value.trim();
  } else {
    workspace.urlBindings.push({ id: uid("binding"), patterns: [pattern], productId, environmentIds, primaryUrl: safeUrl().href, displayMode: el.displayMode.value, label: el.label.value.trim(), active: true });
  }
  workspace = await saveWorkspace(workspace);
  products();
  renderQuick();
  showMessage(tr("URL salva. A toolbar reconhecerá este ambiente ao recarregar a aba."));
  if (sourceTabId) await chrome.tabs.reload(sourceTabId);
});

async function init() {
  el.version.textContent = `v${chrome.runtime.getManifest().version}`;
  const params = new URLSearchParams(location.search);
  const requestedTabId = Number(params.get("tabId"));
  const tab = Number.isInteger(requestedTabId) && requestedTabId > 0
    ? await chrome.tabs.get(requestedTabId)
    : (await chrome.tabs.query({ active: true, currentWindow: true }))[0];
  sourceTabId = params.has("sourceUrl") ? null : tab?.id;
  sourceUrl = params.get("sourceUrl") || tab?.url || "";
  workspace = await getWorkspace();
  const theme = workspace.preferences?.appearanceTheme;
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
  localizePopup(workspace.preferences?.language || (navigator.language.startsWith("es") ? "es" : navigator.language.startsWith("en") ? "en" : "pt-BR"));
  let parsed;
  try { parsed = new URL(sourceUrl); } catch {}
  if (!parsed || !["http:", "https:"].includes(parsed.protocol)) { el.loading.textContent = tr("Esta página do navegador não pode ser salva."); return; }
  const access = await chrome.runtime.sendMessage({ type: "qts:get-access-state" });
  el.loading.hidden = true;
  if (!access?.active) { el.loggedOut.hidden = false; return; }
  el.siteHost.textContent = parsed.host;
  guessedProductName = productNameFor(parsed.host);
  el.activeUrl.value = sourceUrl;
  el.sensitiveWarning.hidden = !(parsed.search || parsed.hash);
  products();
  renderQuick();
  preview();
  el.urlForm.hidden = false;
}
init().catch((error) => { el.loading.textContent = `${tr("Não foi possível ler seus dados:")} ${error.message}`; });
