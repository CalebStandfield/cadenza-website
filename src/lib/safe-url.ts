const SAFE_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

/** `href` when it is an in-page anchor or an http(s) or mailto url, else "#". Missing/blank input and blocked schemes (javascript:, data:, and the rest) all give "#". */
export function safeHref(href: string | null | undefined): string {
  if (!href) return "#";
  if (href.startsWith("#")) return href;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  try {
    return SAFE_PROTOCOLS.has(new URL(href).protocol) ? href : "#";
  } catch {
    return "#";
  }
}

/** True for an http(s) url, which opens in a new tab. */
export function isExternal(href: string): boolean {
  return /^https?:/i.test(href);
}
