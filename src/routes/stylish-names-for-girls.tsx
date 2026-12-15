import { createFileRoute } from "@tanstack/react-router";
import { NamePage } from "@/components/names/NamePage";
import { GIRLS_PAGE } from "@/lib/name-pages";
import { SITE_URL, jsonLd, pageHead } from "@/lib/seo";

const PATH = "/stylish-names-for-girls";

export const Route = createFileRoute("/stylish-names-for-girls")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({ path: PATH, title: GIRLS_PAGE.title, description: GIRLS_PAGE.description }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: "Stylish Names for Girls",
            item: `${SITE_URL}${PATH}`,
          },
        ],
      }),
      jsonLd({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: GIRLS_PAGE.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    ],
  }),
  component: () => <NamePage content={GIRLS_PAGE} />,
});
