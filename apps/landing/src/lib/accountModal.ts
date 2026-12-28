export const OPEN_ACCOUNT_MODAL_EVENT = "qts:open-account-modal";
export const ACCOUNT_MODAL_HASH = "#entrar";

export function openAccountModal(): void {
  // The modal lives in PricingSection, which only the home page renders. On any other page (legal
  // pages, trust center, community) go home with a hash that PricingSection reads on mount.
  if (!document.getElementById("planos")) {
    window.location.assign(`${import.meta.env.BASE_URL}${ACCOUNT_MODAL_HASH}`);
    return;
  }
  window.dispatchEvent(new Event(OPEN_ACCOUNT_MODAL_EVENT));
}
