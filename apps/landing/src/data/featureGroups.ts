import type { IconName } from "../components/Icon";

// Structure only (icons, grouping, roles): the actual copy (titles/descriptions) lives in i18n
// translations.ts under `t.features`, keyed by these same `key` values.
// Who on an agile team reaches for the tool first. Drives the role filter on the landing page.
export type FeatureRole = "qa" | "dev" | "automation" | "demo";

export interface FeatureItem {
  key: string;
  icon: IconName;
  roles: FeatureRole[];
}

export interface FeatureGroup {
  key: string;
  icon: IconName;
  items: FeatureItem[];
}

export const featureGroups: FeatureGroup[] = [
  {
    key: "evidence",
    icon: "camera",
    items: [
      { key: "testStatus", icon: "check2Circle", roles: ["qa"] },
      { key: "passFail", icon: "checkSquare", roles: ["qa"] },
      { key: "notesShapes", icon: "square", roles: ["qa", "demo"] },
      { key: "line", icon: "dashLg", roles: ["qa", "demo"] },
      { key: "blurElements", icon: "dropletHalf", roles: ["qa", "demo"] },
      { key: "holofote", icon: "sunFill", roles: ["demo"] },
      { key: "screenshot", icon: "camera", roles: ["qa", "dev"] },
      { key: "recording", icon: "recordCircle", roles: ["qa", "demo"] },
    ],
  },
  {
    key: "inspection",
    icon: "braces",
    items: [
      { key: "inspectors", icon: "braces", roles: ["qa", "dev"] },
      { key: "jsonStudio", icon: "codeSlash", roles: ["dev", "qa"] },
      { key: "forceHttp", icon: "exclamationTriangle", roles: ["dev", "qa"] },
      { key: "errorMonitor", icon: "bug", roles: ["qa", "dev"] },
      { key: "freezeClock", icon: "pauseCircle", roles: ["qa", "dev"] },
      { key: "clickSpy", icon: "mouse2", roles: ["qa", "automation"] },
      { key: "breakpointViewer", icon: "aspectRatio", roles: ["dev", "qa"] },
      { key: "pixelPerfect", icon: "rulers", roles: ["dev"] },
      { key: "languageValidator", icon: "translate", roles: ["qa"] },
    ],
  },
  {
    key: "productivityKit",
    icon: "lightningCharge",
    items: [
      { key: "characterCounter", icon: "fonts", roles: ["qa"] },
      { key: "multiClick", icon: "lightningCharge", roles: ["qa", "dev"] },
      { key: "inputLab", icon: "checkSquare", roles: ["qa"] },
      { key: "fakerFill", icon: "stars", roles: ["qa", "dev"] },
      { key: "qrCode", icon: "qrCode", roles: ["dev", "qa"] },
      { key: "clearSiteData", icon: "eraser", roles: ["qa", "dev"] },
    ],
  },
  {
    key: "macroStudio",
    icon: "puzzle",
    items: [{ key: "macroStudio", icon: "puzzle", roles: ["automation", "qa"] }],
  },
  {
    key: "stepsRecorder",
    icon: "checkSquare",
    items: [{ key: "stepsRecorder", icon: "checkSquare", roles: ["qa", "automation"] }],
  },
  {
    key: "keyView",
    icon: "keyboard",
    items: [{ key: "keyView", icon: "keyboard", roles: ["demo"] }],
  },
  {
    key: "elementCapture",
    icon: "crosshair",
    items: [{ key: "elementCapture", icon: "crosshair", roles: ["automation"] }],
  },
  {
    key: "sandboxData",
    icon: "key",
    items: [
      { key: "testAccounts", icon: "key", roles: ["qa", "dev"] },
      { key: "paymentMethods", icon: "creditCard", roles: ["qa", "dev"] },
      { key: "resources", icon: "link45deg", roles: ["qa", "dev"] },
    ],
  },
];
