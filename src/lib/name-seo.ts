import type { NamePageContent } from "./name-pages";
import { breadcrumbLd, faqLd, pageHead } from "./seo";

/** Title, description, canonical, preview image, breadcrumb and FAQ structured data for a name idea page. */
export function namePageHead(content: NamePageContent) {
  const path = `/${content.slug}`;
  return {
    ...pageHead({
      path,
      title: content.title,
      description: content.description,
      image: `/og/${content.slug}.jpg`,
      imageAlt: `${content.navLabel} in stylish fonts – StylishNameMaker`,
    }),
    scripts: [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Name ideas", path: "/name-ideas" },
        { name: content.navLabel, path },
      ]),
      faqLd(content.faqs),
    ],
  };
}
