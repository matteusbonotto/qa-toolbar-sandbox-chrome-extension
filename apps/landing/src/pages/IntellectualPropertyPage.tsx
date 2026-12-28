import { useEffect, useState } from "react";
import { LegalLayout } from "../components/LegalLayout";
import { useI18n } from "../i18n/I18nProvider";
import { loadLegalRegistration, resolveLegalStatusCopy, type LegalRegistrationRecord } from "../legal/legalRegistration";

export function IntellectualPropertyPage() {
  const { t, locale } = useI18n();
  const [legal, setLegal] = useState<LegalRegistrationRecord | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    void loadLegalRegistration().then((record) => {
      setLegal(record);
      setLoaded(true);
    });
  }, []);

  const localeTag = locale === "en" ? "en-US" : locale === "es" ? "es-ES" : "pt-BR";
  const formatDate = (iso: string | null) => (iso ? new Date(`${iso}T00:00:00`).toLocaleDateString(localeTag) : "");
  const statusCopy = legal ? resolveLegalStatusCopy(legal, t.legal.status, formatDate) : null;

  const registration = (
    <>
      {loaded && statusCopy ? (
        <div className="qts-legal-status-block" role="status">
          <strong>{statusCopy.title}</strong>
          <p>{statusCopy.body}</p>
          {statusCopy.disclaimer ? <p className="qts-legal-disclaimer">{statusCopy.disclaimer}</p> : null}
          {legal?.publicQueryUrl ? (
            <a href={legal.publicQueryUrl} target="_blank" rel="noreferrer" className="qts-legal-query-link">
              {legal.publicQueryUrl}
            </a>
          ) : null}
          {legal?.publicNotice ? <p>{legal.publicNotice}</p> : null}
        </div>
      ) : loaded ? (
        <p className="qts-legal-disclaimer" role="status">{t.legal.statusUnavailable}</p>
      ) : (
        <p className="qts-legal-disclaimer qts-skeleton-line" role="status">{t.legal.statusLoading}</p>
      )}
      <p className="qts-legal-language-note">{t.legal.languageNote}</p>
    </>
  );

  return (
    <LegalLayout
      title={t.legal.title}
      lead={t.legal.lead}
      sections={[
        { id: "titularidade", title: t.legal.ownershipTitle, body: <p>{t.legal.ownershipBody}</p> },
        { id: "uso", title: t.legal.usageTitle, body: <p>{t.legal.usageBody}</p> },
        { id: "registro", title: t.legal.registrationTitle, body: registration },
        {
          id: "terceiros",
          title: t.legal.thirdPartyTitle,
          body: (
            <>
              <p>{t.legal.thirdPartyIntro}</p>
              <ul className="qts-third-party-grid">
                {t.legal.thirdPartyItems.map((item) => (
                  <li key={item.name} className="qts-third-party-item">
                    <strong>{item.name}</strong>
                    <span>{item.purpose}</span>
                    <small>{item.license}</small>
                  </li>
                ))}
              </ul>
              <p className="qts-legal-disclaimer">{t.legal.thirdPartyBody}</p>
            </>
          ),
        },
        { id: "contato", title: t.legal.contactTitle, body: <p>{t.legal.contactBody}</p> },
      ]}
    />
  );
}
