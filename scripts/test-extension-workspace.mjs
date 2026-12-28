import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { FEATURE_REGISTRY, DEFAULT_ENABLED_TOOLS, DEMO_CLIENT_ID, DEMO_PROJECT_ID, DEMO_PRODUCT_ID, DEMO_ENVIRONMENT_ID, DEMO_URL_BINDING_ID, DEMO_SITE_URL_PATTERN, LEGACY_DEMO_SITE_URL_PATTERN, normalizeUrlPatterns, normalizeWorkspace } from "../apps/extension/src/lib/storage.js";

assert.deepEqual(FEATURE_REGISTRY.map((feature) => feature.key), DEFAULT_ENABLED_TOOLS);
assert.equal(new Set(FEATURE_REGISTRY.map((feature) => feature.key)).size, FEATURE_REGISTRY.length);
assert.equal(new Set(FEATURE_REGISTRY.map((feature) => feature.menuItemId)).size, FEATURE_REGISTRY.length);
assert.ok(FEATURE_REGISTRY.every((feature) => feature.label && feature.icon && feature.menuItemId));
const classicStorageSource = await readFile(new URL("../apps/extension/src/lib/storage-content.js", import.meta.url), "utf8");
const classicRegistryBlock = classicStorageSource.match(/const FEATURE_REGISTRY = Object\.freeze\(\[([\s\S]*?)\]\.map\(/)?.[1] || "";
const classicRegistry = [...classicRegistryBlock.matchAll(/\["([^"]+)","([^"]+)","([^"]+)","([^"]+)","([^"]*)"\]/g)]
  .map((match) => ({ key: match[1], label: match[2], menuItemId: match[3], icon: match[4], planFeature: match[5] || null }));
assert.deepEqual(classicRegistry, FEATURE_REGISTRY.map(({ key, label, menuItemId, icon, planFeature }) => ({ key, label, menuItemId, icon, planFeature })), "Classic and module feature registries diverged");

assert.deepEqual(normalizeUrlPatterns("https://example.com"), ["https://example.com/*"]);
assert.deepEqual(normalizeUrlPatterns("example.com\nhttps://example.com/app"), ["*://example.com/*", "https://example.com/app*"]);

const workspace = normalizeWorkspace({
  clients: [{ id: "client-a", name: "Cliente" }],
  projects: [{ id: "project-a", clientId: "client-a", name: "Projeto" }],
  products: [{ id: "product-a", projectId: "project-a", name: "Produto" }],
  environments: [{ id: "env-a", productId: "product-a", name: "QA", url: "https://qa.example.com" }],
  preferences: { compactMode: true },
});

assert.equal(workspace.schemaVersion, 19);
assert.equal(workspace.environments[0].name, "QA");
assert.equal(workspace.environments[0].productId, undefined);
assert.equal(workspace.urlBindings.length, 1);
assert.equal(workspace.urlBindings[0].productId, "product-a");
assert.deepEqual(workspace.urlBindings[0].environmentIds, ["env-a"]);
assert.deepEqual(workspace.urlBindings[0].patterns, ["https://qa.example.com/*"]);
assert.equal(workspace.preferences.compactMode, true);
assert.deepEqual(workspace.preferences.compactEntities, { client: false, project: true, product: true });
assert.equal(workspace.preferences.enabledTools.includes("paymentMethods"), true);
assert.equal(workspace.preferences.enabledTools.includes("macroStudio"), true);
assert.equal(workspace.preferences.enabledTools.includes("keyView"), true);
assert.equal(workspace.preferences.enabledTools.includes("elementCapture"), true);
assert.equal(workspace.preferences.enabledTools.includes("blurElements"), true);
assert.equal(workspace.preferences.enabledTools.includes("holofote"), true);
assert.equal(workspace.preferences.enabledTools.includes("stepsRecorder"), true);
assert.equal(workspace.preferences.enabledTools.includes("pixelPerfect"), true);
assert.equal(workspace.preferences.enabledTools.includes("languageValidator"), true);
assert.equal(workspace.preferences.enabledTools.includes("clearSiteData"), true);
assert.equal(workspace.preferences.enabledTools.includes("multiTester"), true);
assert.equal(workspace.preferences.mobileDrawerPosition, "bottom");
assert.equal(workspace.preferences.mobileToolbarPosition, "top");
assert.deepEqual(workspace.preferences.keyView, { enabled: false, typingMode: false, theme: "dark", position: "bottom-center", mouseEffects: true, keySize: "medium", mouseSize: "medium" });

const macroWorkspace = normalizeWorkspace({
  macros: [{
    id: "checkout",
    name: "Checkout feliz",
    steps: [
      { action: "click", selector: "#buy" },
      { action: "fill", selector: "#name", value: "Pessoa QA" },
      { action: "multiClick", selector: "#plus", count: 999, interval: 99999 },
      { action: "fill", selector: "#password", value: "must-not-survive" },
      { action: "javascript", value: "alert(1)" },
    ],
  }],
  preferences: { pinnedMacroIds: ["checkout"] },
});
assert.equal(macroWorkspace.macros.length, 1);
assert.equal(macroWorkspace.macros[0].steps.length, 3);
assert.equal(macroWorkspace.macros[0].steps[2].count, 100);
assert.equal(macroWorkspace.macros[0].steps[2].interval, 5_000);
assert.deepEqual(macroWorkspace.preferences.pinnedMacroIds, ["checkout"]);
assert.equal(JSON.stringify(macroWorkspace).includes("must-not-survive"), false);

const stepsWorkspace = normalizeWorkspace({
  schemaVersion: 12,
  stepRecordings: [{
    id: "checkout-steps", name: "Checkout", mode: "gherkin", locale: "en",
    steps: [
      { id: "open", action: "start", keyword: "given", text: "Open checkout", url: "https://example.com/checkout" },
      { id: "email", action: "input", keyword: "when", text: "Type qa@example.com", target: "#email", expectedResult: "Email accepted" },
      { id: "password", action: "input", text: "super-secret", target: "input[name=password]" },
      { id: "manual", action: "unsupported", keyword: "invalid", text: "Review result" },
    ],
  }],
});
assert.equal(stepsWorkspace.stepRecordings.length, 1);
assert.equal(stepsWorkspace.stepRecordings[0].mode, "gherkin");
assert.equal(stepsWorkspace.stepRecordings[0].locale, "en");
assert.equal(stepsWorkspace.stepRecordings[0].steps[2].text, "[valor protegido]");
assert.equal(stepsWorkspace.stepRecordings[0].steps[2].sensitive, true);
assert.equal(stepsWorkspace.stepRecordings[0].steps[3].action, "manual");
assert.equal(stepsWorkspace.stepRecordings[0].steps[3].keyword, "and");
assert.equal(JSON.stringify(stepsWorkspace).includes("super-secret"), false);

const cappedSteps = normalizeWorkspace({ stepRecordings: [{ steps: Array.from({ length: 250 }, (_, index) => ({ action: "manual", text: `Step ${index}` })) }] });
assert.equal(cappedSteps.stepRecordings[0].steps.length, 200);

const filteredTools = normalizeWorkspace({ schemaVersion: 12, preferences: { enabledTools: ["inspectors", "unknown-tool"] } });
assert.deepEqual(filteredTools.preferences.enabledTools, ["inspectors", "testStatus", "testSession", "reportBuilder", "clearSiteData", "multiTester"]);
assert.deepEqual(normalizeWorkspace({ preferences: { customShortcuts: { inspectors: "Ctrl+Shift+I", bogus: "Ctrl+B", keyView: "F1", pixelPerfect: "Alt+P" } } }).preferences.customShortcuts, { inspectors: "Ctrl+Shift+I", keyView: "F1", pixelPerfect: "Alt+P" });

assert.deepEqual(normalizeWorkspace({}).preferences.pinnedTools, [], "additional shortcuts are optional");
assert.deepEqual(
  normalizeWorkspace({ preferences: { pinnedTools: ["clickSpy", "freezeClock", "forceHttp", "inspectors", "fakerFill"] } }).preferences.pinnedTools,
  ["clickSpy", "freezeClock", "forceHttp", "inspectors", "fakerFill"],
  "no cap on how many pinnable Tools shortcuts survive normalization (founder decision, 2026-08-21)",
);
assert.deepEqual(
  normalizeWorkspace({ preferences: { pinnedTools: ["passFail", "screenshot", "record", "unknown-tool", "blurMode", "holofoteMode"] } }).preferences.pinnedTools,
  ["blurElements", "holofote"],
  "mandatory and unknown legacy buttons are not stored; renamed tools migrate",
);

const upgradedTools = normalizeWorkspace({ schemaVersion: 2, preferences: { enabledTools: ["inspectors"] } });
assert.deepEqual(upgradedTools.preferences.enabledTools, ["inspectors", "characterCounter", "macroStudio", "multiClick", "inputLab", "fakerFill", "keyView", "errorMonitor", "elementCapture", "blurElements", "holofote", "stepsRecorder", "pixelPerfect", "testStatus", "testSession", "reportBuilder", "clearSiteData", "multiTester"]);

const schemaThreeUpgrade = normalizeWorkspace({ schemaVersion: 3, preferences: { enabledTools: ["inspectors"], keyView: { enabled: true, typingMode: true, theme: "light", position: "middle-right", mouseEffects: false } } });
assert.deepEqual(schemaThreeUpgrade.preferences.enabledTools, ["inspectors", "keyView", "errorMonitor", "elementCapture", "blurElements", "holofote", "stepsRecorder", "pixelPerfect", "testStatus", "testSession", "reportBuilder", "clearSiteData", "multiTester"]);
assert.deepEqual(schemaThreeUpgrade.preferences.keyView, { enabled: true, typingMode: true, theme: "light", position: "middle-right", mouseEffects: false, keySize: "medium", mouseSize: "medium" });
assert.equal(normalizeWorkspace({ schemaVersion: 4, preferences: { keyView: { position: "outside", theme: "pink" } } }).preferences.keyView.position, "bottom-center");
assert.deepEqual(normalizeWorkspace({ preferences: { keyView: { keySize: "large", mouseSize: "small" } } }).preferences.keyView, { enabled: false, typingMode: false, theme: "dark", position: "bottom-center", mouseEffects: true, keySize: "large", mouseSize: "small" });
assert.deepEqual(normalizeWorkspace({ preferences: { keyView: { keySize: "huge", mouseSize: "tiny" } } }).preferences.keyView, { enabled: false, typingMode: false, theme: "dark", position: "bottom-center", mouseEffects: true, keySize: "medium", mouseSize: "medium" });
assert.deepEqual(normalizeWorkspace({ preferences: { compactMode: true, compactEntities: { client: true, project: false, product: true } } }).preferences.compactEntities, { client: true, project: false, product: true });

// breadcrumbOrder: default is client-first; a custom order is preserved verbatim; malformed/
// partial/duplicate input still yields all 3 keys exactly once (never drops a breadcrumb segment).
assert.deepEqual(normalizeWorkspace({}).preferences.breadcrumbOrder, ["client", "project", "product"]);
assert.deepEqual(normalizeWorkspace({ preferences: { breadcrumbOrder: ["product", "client", "project"] } }).preferences.breadcrumbOrder, ["product", "client", "project"]);
assert.deepEqual(normalizeWorkspace({ preferences: { breadcrumbOrder: ["product", "product", "bogus"] } }).preferences.breadcrumbOrder, ["product", "client", "project"]);
assert.deepEqual(normalizeWorkspace({ preferences: { breadcrumbOrder: "not-an-array" } }).preferences.breadcrumbOrder, ["client", "project", "product"]);

// toolsMenuOrder: same idea, but against the full DEFAULT_ENABLED_TOOLS list — a custom order
// with one tool moved to the front is preserved verbatim, and unknown/missing entries never drop
// or duplicate a real tool.
assert.deepEqual(normalizeWorkspace({}).preferences.toolsMenuOrder, DEFAULT_ENABLED_TOOLS);
const reordered = ["elementCapture", ...DEFAULT_ENABLED_TOOLS.filter((tool) => tool !== "elementCapture")];
assert.deepEqual(normalizeWorkspace({ preferences: { toolsMenuOrder: reordered } }).preferences.toolsMenuOrder, reordered);
assert.deepEqual(normalizeWorkspace({ preferences: { toolsMenuOrder: ["bogus-tool", "keyView", "keyView"] } }).preferences.toolsMenuOrder[0], "keyView");
assert.equal(normalizeWorkspace({ preferences: { toolsMenuOrder: ["bogus-tool", "keyView", "keyView"] } }).preferences.toolsMenuOrder.length, DEFAULT_ENABLED_TOOLS.length);

// Environments no longer depend on a product at all (see normalizeUrlBindings in storage.js —
// the fix for "DEV AR"/"DEV BO" duplication moves the product association onto the binding), so
// an environment with no product/URL relationship yet still survives; only a binding referencing
// a missing product gets dropped.
const orphaned = normalizeWorkspace({ clients: [], projects: [], products: [], environments: [{ id: "bad", name: "Bad" }], urlBindings: [{ patterns: ["https://bad.example.com"], productId: "missing", environmentIds: ["bad"] }] });
assert.equal(orphaned.environments.length, 1);
assert.equal(orphaned.urlBindings.length, 0);

// The reported bug: importing 4 tiers × 2 countries used to require 8 separate environments
// (one per product) because Environment.productId was single. Confirm the new shape lets ONE
// environment relate to N products via N bindings, with each URL resolving to the right product.
const multiCountry = normalizeWorkspace({
  clients: [{ id: "client-a", name: "Cineluna" }],
  projects: [{ id: "project-a", clientId: "client-a", name: "Cinemas" }],
  products: [
    { id: "product-ar", projectId: "project-a", name: "AR" },
    { id: "product-bo", projectId: "project-a", name: "BO" },
  ],
  environments: [{ id: "env-dev", name: "DEV" }],
  urlBindings: [
    { patterns: ["https://ar-dev.cineluna.example"], productId: "product-ar", environmentIds: ["env-dev"] },
    { patterns: ["https://bo-dev.cineluna.example.bo"], productId: "product-bo", environmentIds: ["env-dev"] },
  ],
});
assert.equal(multiCountry.environments.length, 1, "one reusable DEV environment, not one per country");
assert.equal(multiCountry.urlBindings.length, 2);
assert.deepEqual(multiCountry.urlBindings.map((binding) => binding.productId).sort(), ["product-ar", "product-bo"]);
assert.ok(multiCountry.urlBindings.every((binding) => binding.environmentIds.includes("env-dev")));

// Legacy schemaVersion 6 data (environment owned productId + urlPatterns directly) migrates into
// the new shape without merging genuinely-separate legacy environments (e.g. a workspace that had
// already split "DEV AR" and "DEV BO" into two distinct environment records before this fix keeps
// them distinct — this migration only changes storage shape, it doesn't guess which differently
// named/id'd environments were "meant" to be the same tier).
const legacyMigration = normalizeWorkspace({
  schemaVersion: 6,
  clients: [{ id: "client-a", name: "Cineluna" }],
  projects: [{ id: "project-a", clientId: "client-a", name: "Cinemas" }],
  products: [
    { id: "product-ar", projectId: "project-a", name: "AR" },
    { id: "product-bo", projectId: "project-a", name: "BO" },
  ],
  environments: [
    { id: "env-dev-ar", productId: "product-ar", name: "DEV AR", urlPatterns: ["https://ar-dev.cineluna.example/*"], primaryUrl: "https://ar-dev.cineluna.example" },
    { id: "env-dev-bo", productId: "product-bo", name: "DEV BO", urlPatterns: ["https://bo-dev.cineluna.example.bo/*"] },
  ],
});
assert.equal(legacyMigration.environments.length, 2, "migration preserves whatever the legacy workspace already had, doesn't merge by name");
assert.equal(legacyMigration.urlBindings.length, 2);
const arBinding = legacyMigration.urlBindings.find((binding) => binding.productId === "product-ar");
assert.equal(arBinding.environmentIds[0], "env-dev-ar");
assert.equal(arBinding.primaryUrl, "https://ar-dev.cineluna.example", "single-pattern environment's primaryUrl carries over");
const boBinding = legacyMigration.urlBindings.find((binding) => binding.productId === "product-bo");
assert.equal(boBinding.primaryUrl, "", "no primaryUrl was set on the legacy BO environment");

// Re-normalizing an already-migrated (schemaVersion 7) workspace must be idempotent — no
// duplicate bindings from re-running the legacy migration pass.
const reNormalized = normalizeWorkspace(legacyMigration);
assert.equal(reNormalized.urlBindings.length, 2);

// Founder feedback: the "Adicionar URL" modal only ever handled one URL pattern per binding, so
// registering several domains for the same product+environments meant repeatedly re-opening the
// modal, and editing one only ever showed the last pattern saved. Bindings now hold a `patterns`
// array — both reading several at once and merging repeat submissions for the same
// product+environments (by key, see normalizeUrlBindings) must accumulate them, not overwrite.
const multiPattern = normalizeWorkspace({
  clients: [{ id: "client-a", name: "Cliente" }],
  projects: [{ id: "project-a", clientId: "client-a", name: "Projeto" }],
  products: [{ id: "product-a", projectId: "project-a", name: "WebApp" }],
  environments: [{ id: "env-dev", name: "DEV" }],
  urlBindings: [
    { patterns: ["https://ar-dev.example.com/*", "https://bo-dev.example.com/*"], productId: "product-a", environmentIds: ["env-dev"] },
    { patterns: ["https://cl-dev.example.com/*"], productId: "product-a", environmentIds: ["env-dev"] },
  ],
});
assert.equal(multiPattern.urlBindings.length, 1, "same product+environments merges into one binding, not sibling rows");
assert.deepEqual(multiPattern.urlBindings[0].patterns.sort(), ["https://ar-dev.example.com/*", "https://bo-dev.example.com/*", "https://cl-dev.example.com/*"].sort());

// Legacy migration also merges a multi-pattern environment into one binding with all patterns,
// not one binding row per pattern (the pre-fix shape).
const legacyMultiPattern = normalizeWorkspace({
  schemaVersion: 6,
  clients: [{ id: "client-a", name: "Cineluna" }],
  projects: [{ id: "project-a", clientId: "client-a", name: "Cinemas" }],
  products: [{ id: "product-ar", projectId: "project-a", name: "AR" }],
  environments: [{ id: "env-dev-ar", productId: "product-ar", name: "DEV AR", urlPatterns: ["https://ar-dev.cineluna.example/*", "https://ar-dev-alt.cineluna.example/*"] }],
});
assert.equal(legacyMultiPattern.urlBindings.length, 1, "a multi-pattern legacy environment migrates into one binding, not one row per pattern");
assert.deepEqual(legacyMultiPattern.urlBindings[0].patterns.sort(), ["https://ar-dev-alt.cineluna.example/*", "https://ar-dev.cineluna.example/*"].sort());

// Backward-compat: a still-singular legacy `pattern` field (pre-array shape) reads correctly too.
const legacySingularPattern = normalizeWorkspace({
  clients: [{ id: "client-a", name: "Cliente" }],
  projects: [{ id: "project-a", clientId: "client-a", name: "Projeto" }],
  products: [{ id: "product-a", projectId: "project-a", name: "Produto" }],
  environments: [{ id: "env-a", name: "QA" }],
  urlBindings: [{ pattern: "https://qa.example.com", productId: "product-a", environmentIds: ["env-a"] }],
});
assert.deepEqual(legacySingularPattern.urlBindings[0].patterns, ["https://qa.example.com/*"]);

// Test accounts/payment methods used to carry exactly one environmentId and one optional
// productId, so a credential valid in more than one environment/product had to be registered
// once per combination. They now hold environmentIds[]/productIds[] instead — a still-singular
// legacy environmentId/productId (any workspace saved before this change) must keep reading
// correctly, forever, the same way urlBindings' pattern/patterns dual-shape reader does above.
const scopeWorkspace = normalizeWorkspace({
  clients: [{ id: "client-a", name: "Cineluna" }],
  projects: [{ id: "project-a", clientId: "client-a", name: "Cinemas" }],
  products: [
    { id: "product-ar", projectId: "project-a", name: "AR" },
    { id: "product-bo", projectId: "project-a", name: "BO" },
  ],
  environments: [
    { id: "env-dev", name: "DEV" },
    { id: "env-qa", name: "QA" },
  ],
  testAccounts: [
    { id: "account-legacy", environmentId: "env-dev", productId: "product-ar", label: "Legado" },
    { id: "account-multi", environmentIds: ["env-dev", "env-qa"], productIds: ["product-ar", "product-bo"], label: "Multi" },
    { id: "account-orphan", environmentId: "missing-env", label: "Sem ambiente válido" },
  ],
  paymentMethods: [
    { id: "payment-legacy", environmentId: "env-dev", productId: "product-ar", label: "Legado" },
    { id: "payment-unscoped", label: "Todos os ambientes/produtos" },
  ],
});
const legacyAccount = scopeWorkspace.testAccounts.find((account) => account.id === "account-legacy");
assert.deepEqual(legacyAccount.environmentIds, ["env-dev"], "legacy singular environmentId reads into environmentIds[]");
assert.deepEqual(legacyAccount.productIds, ["product-ar"], "legacy singular productId reads into productIds[]");
const multiAccount = scopeWorkspace.testAccounts.find((account) => account.id === "account-multi");
assert.deepEqual(multiAccount.environmentIds.sort(), ["env-dev", "env-qa"]);
assert.deepEqual(multiAccount.productIds.sort(), ["product-ar", "product-bo"]);
assert.equal(scopeWorkspace.testAccounts.some((account) => account.id === "account-orphan"), false, "a test account with zero valid environments is dropped, since environmentIds is required");
const legacyPayment = scopeWorkspace.paymentMethods.find((method) => method.id === "payment-legacy");
assert.deepEqual(legacyPayment.environmentIds, ["env-dev"]);
assert.deepEqual(legacyPayment.productIds, ["product-ar"]);
const unscopedPayment = scopeWorkspace.paymentMethods.find((method) => method.id === "payment-unscoped");
assert.deepEqual(unscopedPayment.environmentIds, [], "empty environmentIds means \"all environments\" for payment methods, unlike test accounts");
assert.deepEqual(unscopedPayment.productIds, []);

// Locked demo entities (Cliente=Toolbar/Projeto=Sandbox/Produto=STAGE, the tutorial/tour seed):
// without preferences.demoWorkspaceSeeded, nothing is injected -- existing/unrelated workspaces
// must never see this appear out of nowhere.
const noSeedFlag = normalizeWorkspace({ clients: [{ id: "client-a", name: "Cliente" }] });
assert.equal(noSeedFlag.clients.some((client) => client.id === DEMO_CLIENT_ID), false, "demo client is never injected without the seeded flag");

// Once seeded, a raw input that already has the three entities gets them locked in place.
const seededPresent = normalizeWorkspace({
  clients: [{ id: DEMO_CLIENT_ID, name: "Toolbar" }, { id: "client-a", name: "Cliente" }],
  projects: [{ id: DEMO_PROJECT_ID, clientId: DEMO_CLIENT_ID, name: "Sandbox" }],
  products: [{ id: DEMO_PRODUCT_ID, projectId: DEMO_PROJECT_ID, name: "STAGE" }],
  preferences: { demoWorkspaceSeeded: true },
});
assert.equal(seededPresent.clients.find((client) => client.id === DEMO_CLIENT_ID)?.locked, true);
assert.equal(seededPresent.projects.find((project) => project.id === DEMO_PROJECT_ID)?.locked, true);
assert.equal(seededPresent.products.find((product) => product.id === DEMO_PRODUCT_ID)?.locked, true);
assert.equal(seededPresent.clients.length, 2, "a real client alongside the demo one survives untouched");

// Simulates the exact threat the founder called out: importing a config file that has no idea
// the demo entities exist (an older export, or a teammate's real workspace) must not delete them
// -- they get re-inserted, still locked, once the seeded flag is set.
const importWithoutDemo = normalizeWorkspace({
  clients: [{ id: "client-a", name: "Cliente" }],
  preferences: { demoWorkspaceSeeded: true },
});
assert.equal(importWithoutDemo.clients.find((client) => client.id === DEMO_CLIENT_ID)?.name, "Toolbar", "demo client is re-created if an import dropped it");
assert.equal(importWithoutDemo.clients.find((client) => client.id === DEMO_CLIENT_ID)?.locked, true);
assert.equal(importWithoutDemo.projects.find((project) => project.id === DEMO_PROJECT_ID)?.name, "Sandbox");
assert.equal(importWithoutDemo.products.find((product) => product.id === DEMO_PRODUCT_ID)?.name, "Sandbox");

// Tampering (renamed, unlocked) is corrected back on the very next normalization pass.
const tampered = normalizeWorkspace({
  clients: [{ id: DEMO_CLIENT_ID, name: "Renamed", locked: false }],
  projects: [{ id: DEMO_PROJECT_ID, clientId: DEMO_CLIENT_ID, name: "Renamed" }],
  products: [{ id: DEMO_PRODUCT_ID, projectId: DEMO_PROJECT_ID, name: "Renamed" }],
  preferences: { demoWorkspaceSeeded: true },
});
assert.equal(tampered.clients.find((client) => client.id === DEMO_CLIENT_ID)?.name, "Toolbar");
assert.equal(tampered.clients.find((client) => client.id === DEMO_CLIENT_ID)?.locked, true);

// The reported gap: locking Cliente/Projeto/Produto alone wasn't enough -- importing a config
// that had no idea about the QA environment or its URL binding left the locked Produto=STAGE
// pointing at nothing, so the toolbar never actually mounted on the demo site. Both must survive
// an import exactly like the three entities above.
const importDroppedEnvAndBinding = normalizeWorkspace({
  clients: [{ id: DEMO_CLIENT_ID, name: "Toolbar" }],
  projects: [{ id: DEMO_PROJECT_ID, clientId: DEMO_CLIENT_ID, name: "Sandbox" }],
  products: [{ id: DEMO_PRODUCT_ID, projectId: DEMO_PROJECT_ID, name: "STAGE" }],
  preferences: { demoWorkspaceSeeded: true },
});
const demoEnv = importDroppedEnvAndBinding.environments.find((environment) => environment.id === DEMO_ENVIRONMENT_ID);
assert.equal(demoEnv?.name, "STAGE", "the demo environment is re-created (named STAGE) if an import dropped it");
assert.equal(importDroppedEnvAndBinding.products.find((product) => product.id === DEMO_PRODUCT_ID)?.name, "Sandbox", "demo product is named Sandbox, not an environment name");
// Rename 2026-12-28 must not change what an existing user saved: a URL of their own bound to the
// demo environment, or an own "STAGE" environment, keeps the demo environment named QA.
const demoEnvUsedByUser = normalizeWorkspace({
  ...importDroppedEnvAndBinding,
  clients: [...importDroppedEnvAndBinding.clients, { id: "client-own", name: "Own" }],
  projects: [...importDroppedEnvAndBinding.projects, { id: "project-own", clientId: "client-own", name: "Own" }],
  products: [...importDroppedEnvAndBinding.products, { id: "product-own", projectId: "project-own", name: "Own" }],
  urlBindings: [...importDroppedEnvAndBinding.urlBindings, { id: "binding-own", productId: "product-own", environmentIds: [DEMO_ENVIRONMENT_ID], patterns: ["https://own.example/*"] }],
});
assert.equal(demoEnvUsedByUser.environments.find((environment) => environment.id === DEMO_ENVIRONMENT_ID)?.name, "QA", "demo environment keeps QA while a user URL uses it");
const ownStage = normalizeWorkspace({ ...importDroppedEnvAndBinding, environments: [...importDroppedEnvAndBinding.environments, { id: "env-own-stage", name: "stage" }] });
assert.equal(ownStage.environments.find((environment) => environment.id === DEMO_ENVIRONMENT_ID)?.name, "QA", "demo environment keeps QA when the user already has a STAGE");
const demoBinding = importDroppedEnvAndBinding.urlBindings.find((binding) => binding.id === DEMO_URL_BINDING_ID);
assert.deepEqual(demoBinding?.patterns, [DEMO_SITE_URL_PATTERN, LEGACY_DEMO_SITE_URL_PATTERN], "the demo site URL binding is re-created if an import dropped it");
// Hosting moved to Firebase (2026-10-22): a workspace saved with the GitHub Pages demo pattern only
// must come back pointing at the new host too, or the live tutorial stops mounting on the demo site.
assert.equal(DEMO_SITE_URL_PATTERN, "https://qatoolbarsandbox.web.app/sandbox/*");
const legacyDemoWorkspace = normalizeWorkspace({
  ...importDroppedEnvAndBinding,
  urlBindings: [{ id: DEMO_URL_BINDING_ID, productId: DEMO_PRODUCT_ID, environmentIds: [DEMO_ENVIRONMENT_ID], patterns: [LEGACY_DEMO_SITE_URL_PATTERN] }],
});
assert.deepEqual(legacyDemoWorkspace.urlBindings.find((binding) => binding.id === DEMO_URL_BINDING_ID)?.patterns, [DEMO_SITE_URL_PATTERN, LEGACY_DEMO_SITE_URL_PATTERN], "a pre-Firebase demo binding is migrated to the new host");
assert.equal(demoBinding?.productId, DEMO_PRODUCT_ID);
assert.deepEqual(demoBinding?.environmentIds, [DEMO_ENVIRONMENT_ID]);

const catalogWorkspace = normalizeWorkspace({
  schemaVersion: 16,
  environments: [{ id: "env-catalog", name: "QA" }],
  testAccounts: [{ id: "account-admin", label: "Admin", accountType: "Administrador", environmentIds: ["env-catalog"] }],
  paymentMethods: [{ id: "payment-card", label: "Cartão QA", type: "card" }],
  devices: [{
    id: "device-qa",
    label: "Notebook QA",
    operatingSystemIds: ["operatingSystem_windows", "missing-os"],
    browserIds: ["browser_chrome", "missing-browser"],
  }],
});
assert.ok(catalogWorkspace.operatingSystems.some((item) => item.id === "operatingSystem_windows"));
assert.ok(catalogWorkspace.browsers.some((item) => item.id === "browser_chrome"));
assert.deepEqual(catalogWorkspace.devices[0].operatingSystemIds, ["operatingSystem_windows"]);
assert.deepEqual(catalogWorkspace.devices[0].browserIds, ["browser_chrome"]);
assert.equal(catalogWorkspace.accountTypes.find((item) => item.name === "Administrador")?.id, catalogWorkspace.testAccounts[0].accountTypeId);
assert.equal(catalogWorkspace.paymentMethodTypes.find((item) => item.id === "paymentMethodType_card")?.id, catalogWorkspace.paymentMethods[0].typeId);

console.log("Extension workspace normalization tests passed.");
