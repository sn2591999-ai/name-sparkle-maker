import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/site/PageShell";
import { IdeaCard } from "@/components/names/NamePage";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { NAME_PAGES } from "@/lib/name-registry";
import { SITE_URL, breadcrumbLd, faqLd, jsonLd, pageHead } from "@/lib/seo";

/** One ready-to-copy name from each of the first ten topics (not the one shown on its card). */
const POPULAR_NAMES = NAME_PAGES.slice(0, 10)
  .map((page) => page.ideas[1] ?? page.ideas[0])
  .filter((idea) => idea !== undefined);

const FAQS = [
  {
    q: "How do I use a stylish name in Free Fire or PUBG?",
    a: "Open the Free Fire or PUBG names page, tap Copy on a name you like, then paste it into the game's rename box. Games limit how long a name can be and block some symbols, so if the name is rejected, try a shorter one or a style with fewer symbols.",
  },
  {
    q: "Why do some symbols show as boxes on my phone?",
    a: "Stylish names are made of Unicode characters, not real fonts. If a phone or app doesn't have a font that includes a character, it shows an empty box instead. Pick a simpler style, such as bold or small caps, which work on almost every device.",
  },
  {
    q: "Can I use these stylish names on Instagram and TikTok?",
    a: "Yes. Instagram and TikTok accept stylish text in your display name and bio. Your username (the @handle) only allows plain letters, numbers, dots and underscores, so use the fancy version for your display name instead.",
  },
  {
    q: "Are these stylish names free to use?",
    a: "Yes. Every name idea and the generator are free, with no sign-up. Copy as many names as you like for your profiles, chats and games.",
  },
  {
    q: "How can I make my own stylish name?",
    a: "Use the stylish name generator on our home page. Type your name, press Generate, and copy any of the 35+ styles. Each name idea page also has its own generator at the top.",
  },
  {
    q: "Which name idea page should I pick?",
    a: "Pick the page for where you'll use the name: a game page such as Free Fire, PUBG or Gaming for gamer tags, a social page such as Instagram, TikTok or WhatsApp for profiles, or a style page such as Aesthetic, Attitude or Cute for a particular look.",
  },
];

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
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Name ideas", path: "/name-ideas" },
      ]),
      faqLd(FAQS),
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

      <section aria-labelledby="about-title" className="mx-auto max-w-3xl px-4 pb-14 sm:px-6">
        <h2
          id="about-title"
          className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
        >
          What are stylish names?
        </h2>
        <div className="mt-4 space-y-4 text-muted-foreground">
          <p>
            Stylish names are names written in fancy-looking letters, such as 𝐁𝐨𝐥𝐝, 𝓈𝒸𝓇𝒾𝓅𝓉 or sᴍᴀʟʟ
            ᴄᴀᴘs, often decorated with symbols like ꧁ ꧂ or ▄︻デ══━一. People use them to make a
            gamer tag, a social media display name or a chat nickname stand out.
          </p>
          <p>
            These letters aren't real fonts. Each one is a separate Unicode character that looks
            like a styled letter, which is why you can copy and paste a stylish name into almost any
            app or game, and it keeps its look without installing anything.
          </p>
          <p>
            Every page below has dozens of ready-made names to copy, tips for that app or game, and
            a generator to turn your own name into stylish text. Not sure where to start? Try the
            popular names just below, or open the{" "}
            <Link to="/" hash="generator" className="font-semibold text-primary hover:underline">
              stylish name generator
            </Link>
            .
          </p>
        </div>
      </section>

      <section aria-labelledby="popular-title" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        <h2
          id="popular-title"
          className="text-center font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
        >
          Popular stylish names to copy
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POPULAR_NAMES.map((idea, index) => (
            <IdeaCard key={`${idea.category}-${idea.name}`} idea={idea} index={index} />
          ))}
        </ul>
      </section>

      <section aria-labelledby="topics-title" className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <h2
          id="topics-title"
          className="text-center font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
        >
          Browse name ideas by topic
        </h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {NAME_PAGES.map((page) => (
            <li key={page.slug}>
              <Link
                to={`/${page.slug}` as "/"}
                className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
              >
                <h3 className="font-display text-xl font-bold">{page.navLabel}</h3>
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

      <section
        id="faq"
        aria-labelledby="faq-title"
        className="mx-auto max-w-3xl px-4 pb-20 sm:px-6"
      >
        <h2
          id="faq-title"
          className="text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          Frequently asked questions
        </h2>
        <Accordion
          type="single"
          collapsible
          className="mt-8 rounded-2xl border border-border bg-card px-5 shadow-card sm:px-7"
        >
          {FAQS.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`q${i}`}
              className={i === FAQS.length - 1 ? "border-b-0" : ""}
            >
              <AccordionTrigger className="py-5 text-left font-display text-base font-bold hover:text-primary hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </PageShell>
  );
}
