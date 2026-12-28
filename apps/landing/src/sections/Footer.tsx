import { useEffect, useState } from "react";
import { useI18n } from "../i18n/I18nProvider";
import { openAccountModal } from "../lib/accountModal";
import { DuneDivider } from "../components/ScrollDecor";
import { COMPANY, CONTACT_EMAIL, CONTACT_MAILTO, SUPPORT_EMAIL, SUPPORT_MAILTO } from "../lib/contact";
import { loadLegalRegistration, type LegalRegistrationRecord } from "../legal/legalRegistration";

const CURRENT_YEAR = new Date().getFullYear();
const DEFAULT_HOLDER = "Matheus Alves Bonotto Santos";

export function Footer() {
  const { t } = useI18n();
  const [legal, setLegal] = useState<LegalRegistrationRecord | null>(null);

  useEffect(() => {
    void loadLegalRegistration().then(setLegal);
  }, []);

  const base = import.meta.env.BASE_URL;

  // The account modal lives in the pricing section, which only the home page renders. Elsewhere the
  // same action takes the visitor to the plans on the home page.
  function startNow() {
    if (document.getElementById("planos")) openAccountModal();
    else window.location.assign(`${base}#planos`);
  }

  return (
    <footer className="qts-footer">
      <DuneDivider tone="navy" className="qts-footer-edge" />
      <div className="qts-container qts-footer-cta">
        <div className="qts-footer-cta-copy">
          <h2>{t.footer.ctaTitle}</h2>
          <p>{t.footer.ctaBody}</p>
        </div>
        <div className="qts-footer-cta-actions">
          <button type="button" className="qts-btn qts-btn-primary" onClick={startNow}>
            {t.nav.installGuest}
          </button>
          <a className="qts-btn qts-btn-ghost" href={`${base}#planos`}>
            {t.hero.ctaPricing}
          </a>
        </div>
      </div>

      {/* Brand moment: the name rises from three dunes as the footer comes in (data-parallax). */}
      <div className="qts-footer-mark" aria-hidden="true">
        <svg className="qts-footer-word" viewBox="0 0 1000 150" data-parallax>
          <text x="0" y="122" textLength="1000" lengthAdjust="spacingAndGlyphs">
            QA Toolbar Sandbox
          </text>
        </svg>
        <svg className="qts-footer-dune is-back" viewBox="0 0 1440 120" preserveAspectRatio="none" data-parallax>
          <path d="M0 70 C220 20 420 30 640 60 S1080 110 1440 40 V120 H0 Z" />
        </svg>
        <svg className="qts-footer-dune is-mid" viewBox="0 0 1440 120" preserveAspectRatio="none" data-parallax>
          <path d="M0 88 C260 56 500 100 780 80 S1200 52 1440 84 V120 H0 Z" />
        </svg>
        <svg className="qts-footer-dune is-front" viewBox="0 0 1440 120" preserveAspectRatio="none" data-parallax>
          <path d="M0 104 C320 84 560 116 860 100 S1260 86 1440 104 V120 H0 Z" />
        </svg>
      </div>

      <div className="qts-container qts-footer-inner">
        <div className="qts-footer-col qts-footer-col-brand">
          <span className="qts-footer-badge">
            <img className="qts-footer-logo" src={`${base}qa-toolbar-sandbox-logo.svg`} alt="" width={64} height={64} />
          </span>
          <div className="qts-footer-brand">
            <span>QA Toolbar Sandbox</span>
            <p className="qts-footer-tagline">{t.footer.tagline}</p>
          </div>
        </div>
        <nav className="qts-footer-col qts-footer-col-product" aria-label={t.footer.colProduct}>
          <span className="qts-footer-col-title">{t.footer.colProduct}</span>
          <a href={`${base}#sobre`}>{t.footer.navAbout}</a>
          <a href={`${base}#ferramentas`}>{t.nav.features}</a>
          <a href={`${base}#planos`}>{t.footer.navPricing}</a>
          <a href={`${base}#suporte`}>{t.footer.navSupport}</a>
        </nav>
        <nav className="qts-footer-col qts-footer-col-trust" aria-label={t.footer.colTrust}>
          <span className="qts-footer-col-title">{t.footer.colTrust}</span>
          <a href={`${base}permissoes`}>{t.footer.navTrust}</a>
          <a href={`${base}termos`}>{t.footer.navTerms}</a>
          <a href={`${base}privacidade`}>{t.footer.navPrivacy}</a>
          <a href={`${base}propriedade-intelectual`}>{t.footer.navIp}</a>
        </nav>
        <div className="qts-footer-col qts-footer-col-contact">
          <span className="qts-footer-col-title">{t.footer.colContact}</span>
          <ul>
            <li>
              <span>{t.footer.supportLabel}</span>
              <a href={SUPPORT_MAILTO}>{SUPPORT_EMAIL}</a>
            </li>
            <li>
              <span>{t.footer.contactLabel}</span>
              <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="qts-container qts-footer-bottom">
        <p className="qts-footer-legal">
          © {CURRENT_YEAR} {legal?.holderName ?? DEFAULT_HOLDER}. {t.footer.allRightsReserved}
          {legal ? <> · {t.legal.status[legal.status].title}</> : null}
        </p>
        <p className="qts-footer-credit">
          <span>
            {t.footer.creditPrefix}{" "}
            <a href={COMPANY.site} target="_blank" rel="noreferrer">
              {COMPANY.brand}®
            </a>
          </span>
          <span>CNPJ {COMPANY.cnpj}</span>
          <span>{t.footer.hq}</span>
        </p>
      </div>
    </footer>
  );
}
