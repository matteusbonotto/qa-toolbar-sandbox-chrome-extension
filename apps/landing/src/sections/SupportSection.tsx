import { Reveal } from "../components/Reveal";
import { useI18n } from "../i18n/I18nProvider";
import { CONTACT_MAILTO, SUPPORT_MAILTO } from "../lib/contact";

export function SupportSection() {
  const { t } = useI18n();

  return (
    <section className="qts-section qts-support" id="suporte" aria-labelledby="qts-support-title">
      <div className="qts-container qts-support-grid">
        <Reveal className="qts-support-main">
          <h2 id="qts-support-title">{t.support.title}</h2>
          <p className="qts-section-lead">{t.support.body}</p>
          <a className="qts-btn qts-btn-primary" href={SUPPORT_MAILTO}>
            {t.support.cta}
          </a>
        </Reveal>
        <Reveal className="qts-support-aside" delay={0.08}>
          <h3>{t.support.customTitle}</h3>
          <p>{t.support.customBody}</p>
          <a className="qts-btn qts-btn-ghost" href={CONTACT_MAILTO}>
            {t.support.customCta}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
