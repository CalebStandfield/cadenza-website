import { useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { Section } from "../components/Section";
import { SCREENS, type ScreenKey } from "../content/screens";
import type { SectionDef } from "../content/sections";
import { TUTORIAL_INTRO, TUTORIAL_STEPS, TUTORIAL_STEP_MS } from "../content/tutorial";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Auto rotating tutorial. A frame loop counts time on the current step, fills
 * its progress segment, and moves on after TUTORIAL_STEP_MS, wrapping after
 * the last. Counts only while the section is in view. The pause button
 * stops it until play.
 */
export function Tutorial({
  section,
  onScreen,
  active = true,
}: {
  section: SectionDef;
  onScreen?: (screen: ScreenKey) => void;
  active?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const total = TUTORIAL_STEPS.length;
  const step = TUTORIAL_STEPS[index];
  const running = playing && active;
  const go = (next: number) => setIndex((next + total) % total);
  const fill = useRef<HTMLSpanElement>(null);
  const elapsed = useRef(0);

  // a new step starts from empty, however it was reached
  useEffect(() => {
    elapsed.current = 0;
    fill.current?.style.setProperty("--progress", "0");
  }, [index]);

  useEffect(() => {
    if (!running) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      const progress = Math.min(elapsed.current / TUTORIAL_STEP_MS, 1);
      fill.current?.style.setProperty("--progress", String(progress));
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setIndex((i) => (i + 1) % total);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, index, total]);

  useEffect(() => onScreen?.(step.screen), [step.screen, onScreen]);

  // warm the next screenshot so the phone does not flash empty
  useEffect(() => {
    new Image().src = SCREENS[TUTORIAL_STEPS[(index + 1) % total].screen].src;
  }, [index, total]);

  return (
    <Section section={section} screen={step.screen}>
      <span className="eyebrow">Tutorial</span>
      <h2>How to use it</h2>
      <p className="lead">{TUTORIAL_INTRO}</p>
      <div
        className="tour"
        role="region"
        aria-roledescription="carousel"
        aria-label="Tutorial"
      >
        <p className="tour-count" aria-hidden="true">
          <span className="tour-current">{pad(index + 1)}</span>
          <span className="tour-total">/ {pad(total)}</span>
        </p>
        <div className="tour-slide" key={index} aria-live={running ? "off" : "polite"}>
          <h3>{step.title}</h3>
          <p className="muted">{step.body}</p>
        </div>
        <div className="tour-progress">
          {TUTORIAL_STEPS.map((s, i) => (
            <button
              key={s.title}
              type="button"
              className="tour-segment"
              aria-label={`Step ${i + 1}: ${s.title}`}
              aria-current={i === index ? "step" : undefined}
              data-state={i < index ? "done" : i === index ? "now" : "todo"}
              onClick={() => go(i)}
            >
              <span className="tour-fill" ref={i === index ? fill : undefined} />
            </button>
          ))}
        </div>
        <div className="tour-controls">
          <button type="button" className="tour-button" aria-label="Previous step" onClick={() => go(index - 1)}>
            <Icon name="chevron-left" size={18} />
          </button>
          <button
            type="button"
            className="tour-button"
            aria-label={playing ? "Pause tutorial" : "Play tutorial"}
            onClick={() => setPlaying(!playing)}
          >
            <Icon name={playing ? "pause" : "play"} size={14} />
          </button>
          <button type="button" className="tour-button" aria-label="Next step" onClick={() => go(index + 1)}>
            <Icon name="chevron-right" size={18} />
          </button>
        </div>
      </div>
    </Section>
  );
}
