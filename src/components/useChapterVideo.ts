import { useCallback, useEffect, useRef, useState } from "react";

/** Index of the chapter that contains `time`. */
function chapterAt(starts: readonly number[], time: number) {
  let i = 0;
  while (i + 1 < starts.length && time >= starts[i + 1]) i++;
  return i;
}

export type ChapterVideo = ReturnType<typeof useChapterVideo>;

/**
 * Plays a video split into chapters. Give `attach` to the <video> ref and `fill` to
 * the current chapter's progress bar, which gets --progress from 0 to 1.
 * Plays only while `active` and not paused by the user. The element can
 * unmount and mount again somewhere else (sticky phone or section phone), it
 * picks up where the last one stopped.
 */
export function useChapterVideo(starts: readonly number[], active: boolean) {
  const element = useRef<HTMLVideoElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [chapter, setChapter] = useState(0);
  const [playing, setPlaying] = useState(true);
  const fill = useRef<HTMLSpanElement>(null);
  const time = useRef(0);
  const running = playing && active;

  const show = useCallback(
    (at: number) => {
      const i = chapterAt(starts, at);
      const end = starts[i + 1] ?? (element.current?.duration || at);
      setChapter(i);
      fill.current?.style.setProperty("--progress", String(Math.min((at - starts[i]) / (end - starts[i] || 1), 1)));
    },
    [starts],
  );

  // a newly mounted element starts where the last one stopped
  const attach = useCallback((node: HTMLVideoElement | null) => {
    element.current = node;
    if (node) node.currentTime = time.current;
    setMounted(node !== null);
  }, []);

  useEffect(() => {
    const video = element.current;
    if (!mounted || !video) return;
    if (!running) {
      video.pause();
      return;
    }
    // autoplay can be blocked, the controls still work after a click
    video.play().catch(() => setPlaying(false));
    let frame = 0;
    const tick = () => {
      time.current = video.currentTime;
      show(time.current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [mounted, running, show]);

  // the fill ref moves to a new bar when the chapter changes
  useEffect(() => show(time.current), [chapter, show]);

  const seek = (i: number) => {
    const n = starts.length;
    time.current = starts[((i % n) + n) % n];
    if (element.current) element.current.currentTime = time.current;
    show(time.current);
  };

  return { attach, fill, chapter, playing, setPlaying, seek };
}
