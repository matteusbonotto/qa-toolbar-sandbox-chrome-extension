import type { CSSProperties } from "react";
import { Reveal } from "../components/Reveal";
import { useI18n } from "../i18n/I18nProvider";

// "Sabooor" is a founder decision for PT-BR only; EN/ES carry a plain professional title and a
// short wordmark instead. The old hotlinked Tenor GIF is gone: the joke is pure type now. Each
// letter bounces in sequence when the strip scrolls in (decorative, aria-hidden), and the word
// drifts sideways with scroll (data-parallax).
export function SemiAutoSection() {
  const { t } = useI18n();
  const letters = [...t.semiauto.wordmark];

  return (
    <section className="qts-section qts-semiauto" id="semi-automatico" aria-labelledby="qts-semiauto-title">
      <div className="qts-container qts-semiauto-inner">
        <Reveal className="qts-semiauto-copy">
          <h2 id="qts-semiauto-title">{t.semiauto.title}</h2>
          <p className="qts-section-lead">{t.semiauto.body}</p>
        </Reveal>
        <Reveal className="qts-sabor" delay={0.1}>
          <p className="qts-sabor-word" aria-hidden="true" data-parallax="x">
            {letters.map((letter, index) => (
              <span key={index} style={{ "--i": index } as CSSProperties}>{letter}</span>
            ))}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
