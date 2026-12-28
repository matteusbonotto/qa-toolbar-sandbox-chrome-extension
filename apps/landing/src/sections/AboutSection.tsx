import type { CSSProperties } from "react";
import { Reveal } from "../components/Reveal";
import { Icon } from "../components/Icon";
import { useI18n } from "../i18n/I18nProvider";

// Before/after instead of mission/vision/values: the same four chores, shown as they are without
// the toolbar and as they become with it, row by row, so the change reads at a glance.
export function AboutSection() {
  const { t } = useI18n();

  return (
    <section className="qts-section" id="sobre" aria-labelledby="qts-about-title">
      <div className="qts-container">
        <Reveal className="qts-section-head">
          <h2 id="qts-about-title">{t.about.title}</h2>
          <p className="qts-section-head-lead">{t.about.lead}</p>
        </Reveal>
        <div className="qts-compare">
          <Reveal className="qts-compare-col is-before">
            <div className="qts-compare-inner" data-parallax>
            <h3>{t.about.beforeLabel}</h3>
            <ul>
              {t.about.before.map((item, index) => (
                <li key={item} style={{ "--i": index } as CSSProperties}>
                  <Icon name="xLg" className="qts-compare-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            </div>
          </Reveal>
          <Reveal className="qts-compare-col is-after" delay={0.08}>
            <div className="qts-compare-inner" data-parallax>
            <h3>{t.about.afterLabel}</h3>
            <ul>
              {t.about.after.map((item, index) => (
                <li key={item} style={{ "--i": index + 1 } as CSSProperties}>
                  <Icon name="checkLg" className="qts-compare-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
