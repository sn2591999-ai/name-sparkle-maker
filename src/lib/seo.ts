export const SITE_NAME = "StylishNameMaker";
/** The one public address of the site. Change only this when moving to a custom domain. */
export const SITE_URL = "https://name-sparkle-maker.vercel.app";

/** Default social preview image (1200x630) in /public. */
export const DEFAULT_OG_IMAGE = "/og/default.jpg";

interface PageSeo {
  /** Route path, e.g. "/about". Used for absolute canonical and og:url. */
  path: string;
  title: string;
  description: string;
  ogType?: "website" | "article";
  /** Path of a 1200x630 JPEG preview image in /public; defaults to the site-wide image. */
  image?: string;
  /** Alt text for the preview image; defaults to the page title. */
  imageAlt?: string;
}

/** Absolute URL on the public site for a path such as "/about". */
export function absoluteUrl(path: string): string {
  return new URL(path, SITE_URL).href;
}

/** Per-page title, description, canonical and social tags for a route's head(). */
export function pageHead({
  path,
  title,
  description,
  ogType = "website",
  image = DEFAULT_OG_IMAGE,
  imageAlt = title,
}: PageSeo) {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:image", content: imageUrl },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: imageAlt },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: imageUrl },
      { name: "twitter:image:alt", content: imageAlt },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}

export function jsonLd(data: Record<string, unknown>) {
  return { type: "application/ld+json", children: JSON.stringify(data) };
}

/** BreadcrumbList structured data with absolute URLs, matching the visible breadcrumb. */
export function breadcrumbLd(items: { name: string; path: string }[]) {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  });
}

/** FAQPage structured data; pass exactly the questions shown on the page. */
export function faqLd(faqs: { q: string; a: string }[]) {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  });
}

/** Public contact address shown on the Contact page and in legal pages. */
export const CONTACT_EMAIL = "sn2591999@gmail.com";
