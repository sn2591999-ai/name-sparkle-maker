import { Link, createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/site/PageShell";
import { CONTACT_EMAIL, jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({
      path: "/privacy",
      title: "Privacy Policy – StylishNameMaker",
      description:
        "Read how StylishNameMaker handles your information. Names you type are converted in your browser, no sign-up is required, and we explain our use of advertising cookies.",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "/" },
          { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "/privacy" },
        ],
      }),
    ],
  }),
  component: PrivacyPage,
});

const SECTIONS = [
  {
    id: "names",
    title: "Names you type",
    body: "The text you enter is converted into stylish fonts right in your browser. We don't ask you to create an account, and we don't save the names you generate.",
  },
  {
    id: "clipboard",
    title: "Copying to your clipboard",
    body: "When you press Copy, the site places that one result on your device's clipboard. It doesn't read anything else from your clipboard.",
  },
  {
    id: "third-parties",
    title: "Fonts and hosting",
    body: "The site's lettering is loaded from Google Fonts, and the site itself is served by a hosting provider. Like most websites, these services may receive basic technical details such as your IP address and browser type when the page loads.",
  },
  {
    id: "advertising",
    title: "Advertising and cookies",
    body: "We may show ads served by third-party vendors, including Google. These vendors use cookies to serve ads based on your previous visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and other sites on the internet. You can opt out of personalized advertising by visiting Google's Ads Settings (adssettings.google.com), or opt out of some third-party vendors' use of cookies for personalized advertising at www.aboutads.info. In regions where consent is required, we'll ask before personalized ads are shown.",
  },
  {
    id: "analytics",
    title: "Usage statistics",
    body: "We may use privacy-friendly statistics, such as page view counts from our hosting provider, to understand which pages are useful. These don't include the names you type.",
  },
  {
    id: "children",
    title: "Children's privacy",
    body: "StylishNameMaker doesn't knowingly collect personal information from anyone, including children under 13.",
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: "If this policy changes, we'll update this page and the date at the top.",
  },
  {
    id: "contact",
    title: "Contact",
    body: `Questions about this policy? Email us at ${CONTACT_EMAIL}.`,
  },
];

function PrivacyPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20">
        <nav aria-label="Breadcrumb" className="text-sm font-medium text-muted-foreground">
          <ol className="flex items-center gap-2">
            <li>
              <Link to="/" className="hover:text-primary">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">
              Privacy Policy
            </li>
          </ol>
        </nav>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated: <time dateTime="2026-12-15">December 15, 2026</time>
        </p>
        <p className="mt-6 text-muted-foreground">
          StylishNameMaker is a free tool for turning names into stylish text. This page explains
          what happens to your information when you use it.
        </p>

        <div className="mt-10 space-y-8">
          {SECTIONS.map((s) => (
            <section key={s.id} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className="font-display text-xl font-bold sm:text-2xl">
                {s.title}
              </h2>
              <p className="mt-2 text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>

        <p className="mt-12 text-muted-foreground">
          Ready to get started?{" "}
          <Link
            to="/"
            hash="generator"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            Create your stylish name
          </Link>{" "}
          or{" "}
          <Link
            to="/about"
            className="font-semibold text-primary underline-offset-4 hover:underline"
          >
            learn more about us
          </Link>
          .
        </p>
      </article>
    </PageShell>
  );
}
