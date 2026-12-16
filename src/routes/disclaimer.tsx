import { createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";
import { CONTACT_EMAIL, breadcrumbLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/disclaimer")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({
      path: "/disclaimer",
      title: "Disclaimer – StylishNameMaker",
      description:
        "Important information about StylishNameMaker's stylish text, name ideas, third-party brand names, advertising and external links.",
    }),
    scripts: [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Disclaimer", path: "/disclaimer" },
      ]),
    ],
  }),
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <SimplePage
      title="Disclaimer"
      updated={{ iso: "2026-12-15", label: "December 15, 2026" }}
      intro={
        <p>
          The information and tools on StylishNameMaker are provided for general and entertainment
          purposes. Please read this page to understand what the site can and can't promise.
        </p>
      }
      sections={[
        {
          id: "display",
          title: "Display and compatibility",
          body: (
            <p>
              Stylish text is made of Unicode characters. How they look depends on the fonts on each
              device and on each app's rules. Some characters may appear as boxes, be read strangely
              by screen readers, or be rejected by a username field. Always check the result before
              saving it.
            </p>
          ),
        },
        {
          id: "names",
          title: "Name ideas",
          body: (
            <p>
              Our name ideas are suggestions only. We don't check whether a name is available,
              allowed by a specific app or game, or free of trademarks. Platform rules described in
              our guides can change at any time, so check the current rules of the app you use.
            </p>
          ),
        },
        {
          id: "brands",
          title: "Brand names",
          body: (
            <p>
              Names of apps and games such as Free Fire, PUBG Mobile, BGMI, Instagram, TikTok,
              WhatsApp, Facebook, Discord and YouTube are trademarks of their respective owners.
              StylishNameMaker is an independent site and isn't affiliated with, endorsed by or
              sponsored by any of them.
            </p>
          ),
        },
        {
          id: "ads",
          title: "Advertising and external links",
          body: (
            <p>
              The site may display ads served by third parties, including Google AdSense, and may
              link to other websites. We don't control and aren't responsible for the content,
              products or privacy practices of advertisers or external sites.
            </p>
          ),
        },
        {
          id: "contact",
          title: "Questions",
          body: (
            <p>
              If you notice something incorrect, please email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              and we'll look into it.
            </p>
          ),
        },
      ]}
    />
  );
}
