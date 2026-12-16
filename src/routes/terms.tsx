import { Link, createFileRoute } from "@tanstack/react-router";
import { SimplePage } from "@/components/site/SimplePage";
import { CONTACT_EMAIL, breadcrumbLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({
      path: "/terms",
      title: "Terms of Use – StylishNameMaker",
      description:
        "The terms for using StylishNameMaker's free stylish text generator and name ideas, including acceptable use, content and limits of liability.",
    }),
    scripts: [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Terms of use", path: "/terms" },
      ]),
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <SimplePage
      title="Terms of use"
      updated={{ iso: "2026-12-15", label: "December 15, 2026" }}
      intro={
        <p>
          These terms explain the rules for using StylishNameMaker. By using the site, you agree to
          them. If you don't agree, please don't use the site.
        </p>
      }
      sections={[
        {
          id: "service",
          title: "The service",
          body: (
            <p>
              StylishNameMaker is a free tool that converts text into Unicode characters that look
              like different fonts, and offers name ideas for profiles and games. The tool runs in
              your browser. We may change, add or remove features at any time.
            </p>
          ),
        },
        {
          id: "use",
          title: "Acceptable use",
          body: (
            <ul className="list-disc space-y-2 pl-5 marker:text-primary">
              <li>Use the site only for lawful purposes.</li>
              <li>
                Don't use generated text to harass, threaten, impersonate or mislead others, or to
                break the rules of the apps and games where you paste it.
              </li>
              <li>
                Don't try to disrupt the site, scrape it at a harmful rate or access it in ways it
                isn't meant to be accessed.
              </li>
            </ul>
          ),
        },
        {
          id: "content",
          title: "Your text and name ideas",
          body: (
            <p>
              Text you type stays yours. The name ideas on our pages are suggestions you're free to
              use. We don't check whether a name is available on any app or game, or whether it's a
              trademark, so please check before using a name for a business or brand.
            </p>
          ),
        },
        {
          id: "ip",
          title: "Our content",
          body: (
            <p>
              The site's design, articles and code belong to StylishNameMaker. You may share links
              to our pages, but please don't copy whole pages or republish our articles without
              permission.
            </p>
          ),
        },
        {
          id: "third-party",
          title: "Third-party apps and ads",
          body: (
            <p>
              We aren't affiliated with Instagram, TikTok, WhatsApp, Facebook, Discord, YouTube,
              Free Fire, PUBG or any other app or game we mention; their names belong to their
              owners. The site may show ads from third parties such as Google. We aren't responsible
              for third-party sites or products you reach through links or ads.
            </p>
          ),
        },
        {
          id: "liability",
          title: "No warranty and limitation of liability",
          body: (
            <p>
              The site is provided "as is". Stylish characters may not display on every device or be
              accepted by every app. To the extent the law allows, we aren't liable for any loss
              that comes from using the site or the text it produces. See our{" "}
              <Link
                to={"/disclaimer" as "/"}
                className="font-semibold text-primary hover:underline"
              >
                disclaimer
              </Link>{" "}
              for more.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes and contact",
          body: (
            <p>
              We may update these terms and will change the date above when we do. Questions? Email{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-primary hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          ),
        },
      ]}
    />
  );
}
