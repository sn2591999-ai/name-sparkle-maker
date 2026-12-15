import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { NAME_PAGES } from "@/lib/name-registry";
import { SITE_URL, jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/name-ideas")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({
      path: "/name-ideas",
      title: "Stylish Name Ideas for Games & Social Media | StylishNameMaker",
      description:
        "Browse all our stylish name ideas: Free Fire, PUBG, Instagram, TikTok, attitude, aesthetic, couple, clan names and more, each with copy-ready fancy text.",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Stylish name ideas",
        url: `${SITE_URL}/name-ideas`,
        hasPart: NAME_PAGES.map((p) => ({
          "@type": "WebPage",
          name: p.navLabel,
          url: `${SITE_URL}/${p.slug}`,
        })),
      }),
    ],
  }),
  component: NameIdeasPage,
});

function NameIdeasPage() {
  return (
    <PageShell>
      <header className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-hero" />
        <div className="mx-auto max-w-3xl px-4 pb-14 pt-14 text-center sm:px-6 sm:pt-20">
          <nav aria-label="Breadcrumb" className="text-sm font-medium text-muted-foreground">
            <ol className="inline-flex items-center gap-2">
              <li>
                <Link to="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                Name ideas
              </li>
            </ol>
          </nav>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            Stylish <span className="text-gradient">name ideas</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Pick a topic to find ready-made names in fancy fonts, tips for each app or game, and a
            generator to style your own name.
          </p>
        </div>
      </header>
      <section aria-label="All name idea pages" className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NAME_PAGES.map((page) => (
            <li key={page.slug}>
              <Link
                to={`/${page.slug}` as "/"}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
              >
                <h2 className="font-display text-xl font-bold">{page.navLabel}</h2>
                <p className="mt-2 flex-1 text-sm text-muted-foreground">{page.summary}</p>
                <p
                  className="mt-4 truncate text-lg text-foreground"
                  style={{
                    fontFamily: "system-ui, 'Segoe UI Symbol', 'Noto Sans Symbols', sans-serif",
                  }}
                >
                  {page.ideas[0]?.text}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  {page.ideas.length} ideas{" "}
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </PageShell>
  );
}
