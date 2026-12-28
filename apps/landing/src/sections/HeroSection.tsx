import { useRef, type PointerEvent } from "react";
import { SandField } from "../components/SandField";
import { useI18n } from "../i18n/I18nProvider";

// Status stamps around the logo: the three results the toolbar records. They land one after the
// other on load (CSS), then fly outward when the hero exits.
//
// Exit choreography: on wide screens the hero is a tall track with a pinned stage
// (data-scroll-progress + data-sticky-stage). lib/parallax.ts writes --qts-p (0 to 1) while it is
// pinned, and every layer reads it at its own rate: copy rises and fades, orb shrinks and drifts,
// ring spins, logo shrinks, stamps fly apart, dunes sink at three speeds. On phones nothing is
// pinned and the same progress follows the hero's own height.
const STAMPS = [
  { key: "pass", label: "pass" },
  { key: "fail", label: "fail" },
  { key: "blocked", label: "blocked" },
] as const;

export function HeroSection() {
  const { t } = useI18n();
  const base = import.meta.env.BASE_URL;
  const visualRef = useRef<HTMLDivElement | null>(null);

  // Pointer parallax: the layers lean toward the cursor (fine pointers only, never with reduced
  // motion). Values are written straight to CSS variables, no React re-render per move.
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const visual = visualRef.current;
    if (!visual || event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = visual.getBoundingClientRect();
    visual.style.setProperty("--mx", (((event.clientX - rect.left) / rect.width) * 2 - 1).toFixed(3));
    visual.style.setProperty("--my", (((event.clientY - rect.top) / rect.height) * 2 - 1).toFixed(3));
  }

  function handlePointerLeave() {
    visualRef.current?.style.setProperty("--mx", "0");
    visualRef.current?.style.setProperty("--my", "0");
  }

  return (
    <section className="qts-hero" id="hero" aria-labelledby="qts-hero-title" data-scroll-progress>
      <div className="qts-hero-stage" data-sticky-stage>
        <SandField />
        <div className="qts-container qts-hero-grid">
          <div className="qts-hero-copy">
            <h1 id="qts-hero-title">{t.hero.title}</h1>
            <p className="qts-hero-lead">{t.hero.lead}</p>
            <div className="qts-hero-actions">
              <a className="qts-btn qts-btn-primary" href="#planos">
                {t.hero.ctaPricing}
              </a>
              <a className="qts-btn qts-btn-ghost" href={`${base}permissoes`}>
                {t.hero.ctaPermissions}
              </a>
            </div>
          </div>
          <div
            className="qts-hero-visual"
            ref={visualRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="qts-hero-orb" aria-hidden="true" />
            <svg className="qts-hero-ring" viewBox="0 0 200 200" aria-hidden="true">
              <circle cx="100" cy="100" r="96" />
              <circle cx="100" cy="100" r="80" />
            </svg>
            <svg className="qts-hero-dune qts-hero-dune-back" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 50 C60 20 120 20 190 42 S320 70 400 34 V80 H0 Z" />
            </svg>
            <svg className="qts-hero-dune qts-hero-dune-mid" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 56 C70 34 140 46 210 40 S330 58 400 42 V80 H0 Z" />
            </svg>
            <svg className="qts-hero-dune qts-hero-dune-front" viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 62 C80 40 150 58 220 52 S340 30 400 50 V80 H0 Z" />
            </svg>
            <div className="qts-hero-logo-wrap">
              {/* Colorido nos dois temas: o disco azul atrás dá contraste, e a versão escura perdia a cor da marca. */}
              <img className="qts-hero-logo" src={`${base}qa-toolbar-sandbox-logo.svg`} alt="QA Toolbar Sandbox" width={430} height={430} fetchPriority="high" />
            </div>
            <div className="qts-hero-stamps" aria-hidden="true">
              {STAMPS.map((stamp) => (
                <span key={stamp.key} className={`qts-stamp qts-stamp-${stamp.key}`}>
                  {stamp.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
