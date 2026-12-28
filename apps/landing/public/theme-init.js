// Runs before first paint (classic, render-blocking, external because the CSP forbids inline
// scripts) so a visitor who picked light or dark never sees a flash of the other theme.
// Keep the storage key in sync with src/lib/theme.ts.
try {
  var stored = localStorage.getItem("qts-landing-theme");
  if (stored === "light" || stored === "dark") document.documentElement.dataset.theme = stored;
} catch (error) {
  // Storage blocked (privacy mode): the system theme applies.
}
