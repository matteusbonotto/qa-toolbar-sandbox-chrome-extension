import { useI18n } from "../i18n/I18nProvider";

// First focusable element on every route: jumps past the navigation to <main id="conteudo">.
export function SkipLink() {
  const { t } = useI18n();
  return (
    <a className="qts-skip-link" href="#conteudo">
      {t.meta.skipToContent}
    </a>
  );
}
