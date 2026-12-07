import { useEffect, useState } from "react";

/**
 * Which of `count` screens the page is on, split evenly over the scroll from
 * the top of the page to where `endId` reaches the middle of the viewport.
 * Null past that point, so the section at `endId` can pick its own screen.
 */
export function useScrollScreen(count: number, endId: string): number | null {
  const [at, setAt] = useState<number | null>(0);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const end = document.getElementById(endId);
      const stop = end ? end.getBoundingClientRect().top + window.scrollY - window.innerHeight / 2 : Infinity;
      const y = window.scrollY;
      setAt(y >= stop ? null : Math.min(count - 1, Math.floor((y / Math.max(stop, 1)) * count)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count, endId]);

  return at;
}
