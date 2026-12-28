import { useEffect } from "react";
import { LegalLayout } from "../components/LegalLayout";
import { useI18n } from "../i18n/I18nProvider";

// Plain-language trust center for /permissoes and /seguranca. Permission reasons are the same
// verified list as the privacy policy (t.privacy.permissions), never a second copy. It speaks in
// user terms (what data, where it lives, who sees it, how to delete it); the stack diagram that
// used to be here exposed implementation details and overflowed on phones, so it is no longer
// shown. `focus` decides which section the page opens on.
export function TrustCenterPage({ focus }: { focus: "permissions" | "security" }) {
  const { t } = useI18n();

  useEffect(() => {
    const id = focus === "security" ? "como-protegemos" : "permissoes";
    document.getElementById(id)?.scrollIntoView({ block: "start" });
  }, [focus]);

  return (
    <LegalLayout
      title={t.trust.title}
      lead={t.trust.lead}
      sections={[
        {
          id: "resumo",
          title: t.trust.factsTitle,
          body: (
            <dl className="qts-trust-facts">
              {t.trust.facts.map((fact) => (
                <div key={fact.title}>
                  <dt>{fact.title}</dt>
                  <dd>{fact.body}</dd>
                </div>
              ))}
            </dl>
          ),
        },
        {
          id: "permissoes",
          title: t.trust.permissionsAnchorTitle,
          body: (
            <>
              <p>{t.trust.simpleExplanationBody}</p>
              <dl className="qts-permissions-list">
                {t.privacy.permissions.map((permission) => (
                  <div key={permission.name} className="qts-permission-item">
                    <dt><code>{permission.name}</code></dt>
                    <dd>{permission.reason}</dd>
                  </div>
                ))}
              </dl>
            </>
          ),
        },
        {
          id: "como-protegemos",
          title: t.trust.securityAnchorTitle,
          body: (
            <ul className="qts-legal-points">
              {t.trust.securityPoints.map((point) => <li key={point}>{point}</li>)}
            </ul>
          ),
        },
        {
          id: "contato",
          title: t.privacy.contactTitle,
          body: (
            <>
              <p>{t.privacy.contactBody}</p>
              <a className="qts-text-link" href={`${import.meta.env.BASE_URL}privacidade`}>{t.trust.fullPolicyLinkLabel}</a>
            </>
          ),
        },
      ]}
    />
  );
}
