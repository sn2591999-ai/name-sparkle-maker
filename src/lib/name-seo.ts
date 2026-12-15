import type { NamePageContent } from "./name-pages";
import { SITE_URL, jsonLd, pageHead } from "./seo";

/** Title, description, canonical, breadcrumb and FAQ structured data for a name idea page. */
export function namePageHead(content: NamePageContent) {
  const path = `/${content.slug}`;
  return {
    ...pageHead({ path, title: content.title, description: content.description }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Name ideas", item: `${SITE_URL}/name-ideas` },
          { "@type": "ListItem", position: 3, name: content.navLabel, item: `${SITE_URL}${path}` },
        ],
      }),
      jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    ],
  };
}
