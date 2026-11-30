import { useEffect } from "react";

/**
 * Jumps to the anchor in the URL once, after the first render. The browser
 * tries before React has drawn the page, so a shared link like #tutorial
 * would otherwise land at the top.
 */
export function useInitialHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
}

/**
 * Mirrors `id` into the URL hash as the page scrolls. Uses replaceState, so
 * scrolling does not fill the back button history or jump the page.
 */
export function useSyncHash(id: string | null) {
  useEffect(() => {
    if (!id || window.location.hash === `#${id}`) return;
    window.history.replaceState(null, "", `#${id}`);
  }, [id]);
}
