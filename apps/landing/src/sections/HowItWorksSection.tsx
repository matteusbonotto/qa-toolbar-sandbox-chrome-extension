import type { CSSProperties } from "react";
import { Reveal } from "../components/Reveal";
import { useI18n } from "../i18n/I18nProvider";

// Scrollytelling: a pinned mock browser on one side, four plain steps on the other. The scroll
// engine (lib/parallax.ts, data-steps) writes data-step on the section as each step passes 60% of
// the viewport, and the mock's CSS state follows it. With reduced motion the live mock is hidden
// and each step shows its own static frame instead. The mock is decorative (aria-hidden): the
// steps carry the meaning as an ordered list.
// Outline icons as the real toolbar draws them (white strokes on the blue bar).
const PATHS = {
  check: "M5 12.5l4.5 4.5L19 7.5",
  x: "M6 6l12 12M18 6L6 18",
  camera: "M4 8h3.5l1.5-2h6l1.5 2H20v11H4zM12 16.5a3 3 0 100-6 3 3 0 000 6z",
  chevron: "M6 9l6 6 6-6",
  gear: "M12 15a3 3 0 100-6 3 3 0 000 6zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1",
  globe: "M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18",
  eye: "M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12zM12 14.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z",
} as const;

function Glyph({ name }: { name: keyof typeof PATHS }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14">
      <path d={PATHS[name]} />
    </svg>
  );
}

function MockBrowser({ className, frame }: { className: string; frame?: number }) {
  const { t } = useI18n();
  const m = t.how.mock;
  const levels = frame ? Array.from({ length: frame }, (_, index) => ` is-s${index + 1}`).join("") : "";
  return (
    <div className={`qts-demo ${className}${levels}`} aria-hidden="true">
      <div className="qts-demo-bar">
        <span className="qts-demo-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="qts-demo-url">{m.url}</span>
      </div>
      <div className="qts-demo-viewport">
        {/* The extension bar, as docked by toolbar.js: solid blue, logo + name, URL pill, environment name,
            then square outline buttons (the simplified default set). */}
        <div className="qts-demo-toolbar">
          <img className="qts-demo-logo" src={`${import.meta.env.BASE_URL}qa-toolbar-sandbox-logo.svg`} alt="" width={18} height={18} />
          <span className="qts-demo-name">QA Toolbar Sandbox</span>
          <span className="qts-demo-pill">
            <Glyph name="globe" />
            {m.url}
          </span>
          <span className="qts-demo-env">STAGE</span>
          <span className="qts-demo-actions">
            <span className="qts-demo-btn is-pass">
              <Glyph name="check" />
            </span>
            <span className="qts-demo-btn is-fail">
              <Glyph name="x" />
            </span>
            <span className="qts-demo-btn is-shot">
              <Glyph name="camera" />
            </span>
            <span className="qts-demo-btn is-rec">
              <i />
            </span>
            <span className="qts-demo-recbox">
              <span className="qts-demo-btn is-stop">
                <i />
              </span>
              <span className="qts-demo-timer">00:12</span>
            </span>
            <span className="qts-demo-btn is-tools">
              {m.tools}
              <Glyph name="chevron" />
            </span>
            <span className="qts-demo-btn is-gear">
              <Glyph name="gear" />
            </span>
          </span>
        </div>
        <div className="qts-demo-page">
          <strong className="qts-demo-heading">{m.heading}</strong>
          <span className="qts-demo-field is-name">
            <small>{m.name}</small>
            <span />
            <span className="qts-demo-marker is-pass">
              <span className="qts-demo-eye">
                <Glyph name="eye" />
              </span>
              <Glyph name="check" />
            </span>
          </span>
          <span className="qts-demo-field">
            <small>{m.email}</small>
            <span />
          </span>
          <span className="qts-demo-field">
            <small>{m.zip}</small>
            <span />
          </span>
          <span className="qts-demo-pay">
            {m.pay}
            <span className="qts-demo-marker is-fail">
              <span className="qts-demo-eye">
                <Glyph name="eye" />
              </span>
              <Glyph name="x" />
            </span>
          </span>
        </div>
        <span className="qts-demo-flash" />
        <span className="qts-demo-thumb">
          <span className="qts-demo-thumb-img" />
          {m.shotName}
        </span>
      </div>
      <div className="qts-demo-report">
        <strong>{m.reportTitle}</strong>
        <ul>
          <li className="is-pass">
            <Glyph name="check" />
            {m.passItem}
          </li>
          <li className="is-fail">
            <Glyph name="x" />
            {m.failItem}
          </li>
        </ul>
        <div className="qts-demo-evidence">
          <span>
            <span className="qts-demo-thumb-img" />
            {m.shotName}
          </span>
          <span>
            <span className="qts-demo-thumb-img is-video" />
            {m.videoName}
          </span>
        </div>
        <span className="qts-demo-ready">{m.ready}</span>
      </div>
    </div>
  );
}

export function HowItWorksSection() {
  const { t } = useI18n();

  return (
    <section className="qts-section qts-how" id="como-funciona" aria-labelledby="qts-how-title" data-tone="ice" data-steps>
      <div className="qts-container">
        <Reveal className="qts-section-head">
          <h2 id="qts-how-title">{t.how.title}</h2>
          <p className="qts-section-head-lead">{t.how.lead}</p>
        </Reveal>
        <div className="qts-how-grid">
          <div className="qts-how-stage">
            <MockBrowser className="qts-demo-live" />
          </div>
          <ol className="qts-how-steps">
            {t.how.steps.map((step, index) => (
              <li key={step.title} className="qts-how-step" data-step-item style={{ "--i": index } as CSSProperties}>
                <span className="qts-how-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <MockBrowser className="qts-how-frame" frame={index + 1} />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
