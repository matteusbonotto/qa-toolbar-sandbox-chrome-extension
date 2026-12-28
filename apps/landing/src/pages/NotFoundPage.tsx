import { useI18n } from "../i18n/I18nProvider";

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <main id="conteudo" tabIndex={-1} className="qts-container qts-not-found">
      <p className="qts-not-found-code" aria-hidden="true">404</p>
      <h1>{t.notFound.title}</h1>
      <p className="qts-section-lead">{t.notFound.body}</p>
      <a className="qts-btn qts-btn-primary" href={import.meta.env.BASE_URL}>{t.notFound.back}</a>
    </main>
  );
}
