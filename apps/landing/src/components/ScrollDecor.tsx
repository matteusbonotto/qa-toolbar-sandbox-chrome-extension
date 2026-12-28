import { useI18n } from "../i18n/I18nProvider";

// Decorative scroll pieces for the home page. Both are aria-hidden: they repeat what the sections
// already say. Motion comes from lib/parallax.ts (data-velocity, data-parallax).

// Two rows of big type, moving in opposite directions. Speed and skew follow scroll velocity.
// Each track repeats the phrase twice so the loop wraps without a seam.
export function VelocityMarquee() {
  const { t } = useI18n();
  const words = [...t.marquee, ...t.marquee];
  const reversed = [...words].reverse();
  return (
    <div className="qts-marquee" data-velocity aria-hidden="true">
      {[words, reversed].map((row, rowIndex) => (
        <div key={rowIndex} className="qts-marquee-track" data-dir={rowIndex ? -1 : 1}>
          {row.map((word, index) => (
            <span key={index} className={(index + rowIndex) % 2 ? "is-outline" : "is-fill"}>
              {word}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

// Three dune ridges between sections, each drifting at its own speed. tone="navy" makes the front
// ridge a solid navy edge (static, so no gap opens) that joins a navy band; flip turns the divider
// upside down to close that band.
export function DuneDivider({ tone, flip = false, className = "" }: { tone?: "navy"; flip?: boolean; className?: string }) {
  return (
    <div className={`qts-dune-divider${tone ? ` is-${tone}` : ""}${flip ? " is-flip" : ""} ${className}`} aria-hidden="true">
      <svg className="qts-dune-layer is-back" viewBox="0 0 1440 140" preserveAspectRatio="none" data-parallax>
        <path d="M0 80 C200 30 380 40 560 70 S960 120 1180 60 S1380 40 1440 50 V140 H0 Z" />
      </svg>
      <svg className="qts-dune-layer is-mid" viewBox="0 0 1440 140" preserveAspectRatio="none" data-parallax>
        <path d="M0 100 C240 70 420 110 700 90 S1100 50 1440 90 V140 H0 Z" />
      </svg>
      <svg className="qts-dune-layer is-front" viewBox="0 0 1440 140" preserveAspectRatio="none" data-parallax={tone ? undefined : ""}>
        <path d="M0 120 C300 96 520 130 820 114 S1240 96 1440 118 V140 H0 Z" />
      </svg>
    </div>
  );
}
