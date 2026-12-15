export const SITE_NAME = "StylishNameMaker";
export const SITE_URL = "https://name-sparkle-maker.vercel.app";

interface PageSeo {
  /** Route path, e.g. "/about". Used for absolute canonical and og:url. */
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article";
}

/** Per-page title, description, canonical and social tags for a route's head(). */
export function pageHead({ path, title, description, ogType = "website" }: PageSeo) {
  const url = new URL(path, SITE_URL).href;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

/** Public contact address shown on the Contact page and in legal pages. */
export const CONTACT_EMAIL = "sn2591999@gmail.com";
