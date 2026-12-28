import { LegalLayout, type LegalSection } from "../components/LegalLayout";
import { useI18n } from "../i18n/I18nProvider";

// Long policy paragraphs read better as one point per sentence.
function ScannableCopy({ text }: { text: string }) {
  const points = text.split(/(?<=[.!?])\s+/).filter(Boolean);
  return <ul className="qts-legal-points">{points.map((point) => <li key={point}>{point}</li>)}</ul>;
}

export function PrivacyPolicyPage() {
  const { t } = useI18n();
  const p = t.privacy;

  const sections: LegalSection[] = [
    {
      id: "permissoes",
      title: p.permissionsTitle,
      body: (
        <dl className="qts-permissions-list">
          {p.permissions.map((permission) => (
            <div key={permission.name} className="qts-permission-item">
              <dt><code>{permission.name}</code></dt>
              <dd>{permission.reason}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    { id: "categorias", title: p.dataCategoriesTitle, body: <ScannableCopy text={p.dataCategoriesBody} /> },
    { id: "coleta", title: p.collectionTitle, body: <ScannableCopy text={p.collectionBody} /> },
    { id: "processamento", title: p.processingTitle, body: <ScannableCopy text={p.processingBody} /> },
    { id: "armazenamento", title: p.storageTitle, body: <ScannableCopy text={p.storageBody} /> },
    { id: "compartilhamento", title: p.sharingTitle, body: <ScannableCopy text={p.sharingBody} /> },
    { id: "retencao", title: p.retentionTitle, body: <ScannableCopy text={p.retentionBody} /> },
    { id: "direitos", title: p.rightsTitle, body: <ScannableCopy text={p.rightsBody} /> },
    { id: "seguranca", title: p.securityTitle, body: <ScannableCopy text={p.securityBody} /> },
    { id: "uso-limitado", title: p.limitedUseTitle, body: <ScannableCopy text={p.limitedUseBody} /> },
    { id: "contato", title: p.contactTitle, body: <p>{p.contactBody}</p> },
  ];

  return (
    <LegalLayout
      title={p.title}
      lead={p.lead}
      meta={<p className="qts-legal-effective-date">{p.effectiveDate}</p>}
      sections={sections}
    />
  );
}
