/**
 * Date (YYYY-MM-DD) each public page's content last changed, shown as <lastmod> in sitemap.xml.
 * Update a page's date by hand when you change what that page says; never use the build date,
 * or search engines learn to ignore it.
 */
export const SITE_LAST_UPDATED = "2026-12-16";

/** Pages whose content changed on a different date than SITE_LAST_UPDATED. */
export const PAGE_LAST_UPDATED: Record<string, string> = {};

export function pageLastUpdated(path: string): string {
  return PAGE_LAST_UPDATED[path] ?? SITE_LAST_UPDATED;
}
