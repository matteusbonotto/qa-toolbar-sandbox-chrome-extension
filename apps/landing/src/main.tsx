import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// Self-hosted variable fonts (woff2, latin subsets picked by unicode-range): no request to a
// third-party font CDN, which the CSP (font-src 'self') would block anyway.
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/inter-tight";
import "@fontsource-variable/jetbrains-mono";
import "./styles/tokens.css";
import "./styles/app.css";
import "./styles/site.css";
import App from "./App";
import { I18nProvider } from "./i18n/I18nProvider";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element #root not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </StrictMode>,
);
