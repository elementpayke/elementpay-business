const FALLBACK = "/dashboard";

/**
 * Returns `next` only if it is a path on this site; otherwise the dashboard.
 *
 * A plain `startsWith("/")` check is not enough: browsers treat `//evil.com`
 * and `/\evil.com` as links to another site, which turns the login page into
 * an open redirect for phishing.
 */
export function safeNextPath(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) {
    return FALLBACK;
  }
  // Control characters (tabs, newlines) are stripped by URL parsers and can
  // turn "/\t/evil.com" into "//evil.com".
  if (/[\u0000-\u001f\u007f]/.test(next)) return FALLBACK;

  try {
    const url = new URL(next, "https://placeholder.invalid");
    if (url.origin !== "https://placeholder.invalid") return FALLBACK;
    return `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return FALLBACK;
  }
}
