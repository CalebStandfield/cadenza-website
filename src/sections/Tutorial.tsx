import { Icon } from "../components/Icon";
import { Section } from "../components/Section";
import type { ChapterVideo } from "../components/useChapterVideo";
import type { SectionDef } from "../content/sections";
import { TUTORIAL_CHAPTERS, TUTORIAL_INTRO, TUTORIAL_VIDEO } from "../content/tutorial";

const pad = (n: number) => String(n).padStart(2, "0");

/** The tutorial screen recording, for whichever phone is showing it. */
export function TutorialVideo({ attach }: { attach: ChapterVideo["attach"] }) {
  return (
    <video
      ref={attach}
      className="phone-shot"
      src={TUTORIAL_VIDEO.src}
      poster={TUTORIAL_VIDEO.poster}
      aria-label={TUTORIAL_VIDEO.label}
      width={720}
      height={1566}
      preload="metadata"
      muted
      playsInline
      loop
    />
  );
}

/**
 * Video tutorial in chapters. The phone plays the recording, the text shows
 * the chapter it is on, and each bar segment is a chapter: it fills as the
 * chapter plays and jumps there on click. The video plays in the sticky phone,
 * or in this section's own phone when `ownPhone` (narrow screens).
 */
export function Tutorial({
  section,
  video,
  ownPhone,
}: {
  section: SectionDef;
  video: ChapterVideo;
  ownPhone: boolean;
}) {
  const total = TUTORIAL_CHAPTERS.length;
  const index = video.chapter;
  const chapter = TUTORIAL_CHAPTERS[index];

  return (
    <Section section={section} media={ownPhone ? <TutorialVideo attach={video.attach} /> : undefined}>
      <span className="eyebrow">Tutorial</span>
      <h2>How to use it</h2>
      <p className="lead">{TUTORIAL_INTRO}</p>
      <div className="tour" role="region" aria-roledescription="carousel" aria-label="Tutorial">
        <p className="tour-count" aria-hidden="true">
          <span className="tour-current">{pad(index + 1)}</span>
          <span className="tour-total">/ {pad(total)}</span>
        </p>
        <div className="tour-slide" key={index} aria-live={video.playing ? "off" : "polite"}>
          <h3>{chapter.title}</h3>
          <p className="muted">{chapter.body}</p>
        </div>
        <div className="tour-progress">
          {TUTORIAL_CHAPTERS.map((c, i) => (
            <button
              key={c.title}
              type="button"
              className="tour-segment"
              aria-label={`Chapter ${i + 1}: ${c.title}`}
              aria-current={i === index ? "step" : undefined}
              data-state={i < index ? "done" : i === index ? "now" : "todo"}
              onClick={() => video.seek(i)}
            >
              <span className="tour-fill" ref={i === index ? video.fill : undefined} />
            </button>
          ))}
        </div>
        <div className="tour-controls">
          <button type="button" className="tour-button" aria-label="Previous chapter" onClick={() => video.seek(index - 1)}>
            <Icon name="chevron-left" size={18} />
          </button>
          <button
            type="button"
            className="tour-button"
            aria-label={video.playing ? "Pause tutorial" : "Play tutorial"}
            onClick={() => video.setPlaying(!video.playing)}
          >
            <Icon name={video.playing ? "pause" : "play"} size={14} />
          </button>
          <button type="button" className="tour-button" aria-label="Next chapter" onClick={() => video.seek(index + 1)}>
            <Icon name="chevron-right" size={18} />
          </button>
        </div>
      </div>
    </Section>
  );
}
