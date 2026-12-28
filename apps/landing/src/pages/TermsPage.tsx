import { LegalLayout } from "../components/LegalLayout";
import { useI18n } from "../i18n/I18nProvider";

export function TermsPage() {
  const { t } = useI18n();

  return (
    <LegalLayout
      title={t.terms.title}
      lead={t.terms.lead}
      meta={<p className="qts-legal-effective-date">{t.terms.effectiveDate}</p>}
      sections={t.terms.sections.map((section, index) => ({
        id: `termo-${index + 1}`,
        title: section.title,
        body: <p>{section.body}</p>,
      }))}
    />
  );
}
