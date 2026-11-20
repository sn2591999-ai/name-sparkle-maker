export const SITE_NAME = "StylishNameMaker";

interface PageSeo {
  /** Route path, e.g. "/about". Used for canonical and og:url (relative until a domain is set). */
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article";
}

/** Per-page title, description, canonical and social tags for a route's head(). */
export function pageHead({ path, title, description, ogType = "website" }: PageSeo) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: ogType },
      { property: "og:url", content: path },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: path }],
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}
