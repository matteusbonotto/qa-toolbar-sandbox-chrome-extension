import { useState, type CSSProperties } from "react";
import { Reveal } from "../components/Reveal";
import { Icon } from "../components/Icon";
import { tutorialVideos } from "../data/tutorialVideos";
import { useI18n } from "../i18n/I18nProvider";

function formatTime(seconds: number): string {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

// One featured player and a chapter list beside it. The recordings are silent real captures, so
// the tool description under the player is the text alternative. Nothing downloads until the
// visitor presses play (preload="none"), nothing autoplays, and switching chapters never starts
// playback by itself.
export function TutorialVideosSection() {
  const { t } = useI18n();
  const base = import.meta.env.BASE_URL;
  const chapters = tutorialVideos.filter((video) => t.features.items[video.key]);
  const [activeKey, setActiveKey] = useState(chapters[0]?.key ?? "");
  const active = chapters.find((video) => video.key === activeKey) ?? chapters[0];
  if (!active) return null;
  const activeText = t.features.items[active.key]!;

  return (
    <section className="qts-section qts-tutorials" data-tone="ice" id="tutoriais" aria-labelledby="qts-tutorials-title">
      <div className="qts-container">
        <Reveal className="qts-section-head">
          <h2 id="qts-tutorials-title">{t.tutorials.title}</h2>
          <p className="qts-section-head-lead">{t.tutorials.lead}</p>
        </Reveal>
        <div className="qts-player">
          <Reveal className="qts-player-main">
            <div className="qts-player-screen">
              <video
                key={active.key}
                className="qts-player-video"
                controls
                muted
                playsInline
                preload="none"
                poster={`${base}tutorial-videos/${active.file}.png`}
                aria-label={activeText.title}
                aria-describedby="qts-player-description"
                width={1440}
                height={960}
              >
                <source src={`${base}tutorial-videos/${active.file}.webm`} type="video/webm" />
              </video>
            </div>
            <div className="qts-player-caption" aria-live="polite">
              <h3>{activeText.title}</h3>
              <p id="qts-player-description">{activeText.details}</p>
              <p className="qts-player-note">{t.tutorials.mediaNote}</p>
            </div>
          </Reveal>
          <Reveal className="qts-chapters" delay={0.1}>
            <p className="qts-chapters-title" id="qts-chapters-title">{t.tutorials.chaptersLabel}</p>
            <ol aria-labelledby="qts-chapters-title">
              {chapters.map((video, index) => {
                const text = t.features.items[video.key]!;
                const isActive = video.key === active.key;
                return (
                  <li key={video.key} style={{ "--i": index } as CSSProperties}>
                    <button
                      type="button"
                      className="qts-chapter"
                      aria-pressed={isActive}
                      onClick={() => setActiveKey(video.key)}
                    >
                      <span className="qts-chapter-icon"><Icon name={video.icon} /></span>
                      <span className="qts-chapter-text">
                        <strong>{text.title}</strong>
                        <span>{text.short}</span>
                      </span>
                      <span className="qts-chapter-time" aria-label={t.tutorials.durationLabel(formatTime(video.seconds))}>
                        {formatTime(video.seconds)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
