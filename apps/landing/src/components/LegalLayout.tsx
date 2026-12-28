import type { ReactNode } from "react";
import { useI18n } from "../i18n/I18nProvider";

export interface LegalSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface LegalLayoutProps {
  title: string;
  lead: string;
  meta?: ReactNode;
  sections: LegalSection[];
}

// Shared shell for terms, privacy, intellectual property and the trust center: one readable
// column (about 70 characters) and, from 960px, a sticky index of the sections on the side.
// Sections are plain h2 blocks in reading order, no cards, so long policies do not zigzag.
export function LegalLayout({ title, lead, meta, sections }: LegalLayoutProps) {
  const { t } = useI18n();

  return (
    <main id="conteudo" tabIndex={-1} className="qts-legal-page">
      <div className="qts-container qts-legal-grid">
        <header className="qts-legal-header">
          <a className="qts-back-link" href={import.meta.env.BASE_URL}>
            {t.privacy.back}
          </a>
          <h1>{title}</h1>
          <p className="qts-legal-lead">{lead}</p>
          {meta}
        </header>
        <nav className="qts-legal-index" aria-label={t.meta.onThisPage}>
          <p className="qts-legal-index-title">{t.meta.onThisPage}</p>
          <ol>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="qts-legal-body">
          {sections.map((section) => (
            <section key={section.id} id={section.id} className="qts-legal-section" aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.body}
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
