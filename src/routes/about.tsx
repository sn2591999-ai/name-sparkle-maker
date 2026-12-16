import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Gamepad2, MessageCircle, Smartphone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site/PageShell";
import { FONT_STYLES, boldScript, doubleStruck, fraktur } from "@/lib/fancy-text";
import { SITE_NAME, breadcrumbLd, jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead({
      path: "/about",
      title: "About StylishNameMaker – How Our Fancy Text Generator Works",
      description:
        "Learn how StylishNameMaker turns plain names into stylish Unicode text you can paste into social media bios, chats and games – free, with no app to install.",
    }),
    scripts: [
      jsonLd({
        "@context": "https://schema.org",
        "@type": "AboutPage",
        name: `About ${SITE_NAME}`,
        inLanguage: "en-US",
      }),
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]),
    ],
  }),
  component: AboutPage,
});

const USES = [
  {
    icon: Smartphone,
    title: "Social media bios",
    text: "Make your Instagram, TikTok or Threads profile name stand out in a crowded feed.",
  },
  {
    icon: MessageCircle,
    title: "Chats and messages",
    text: "Add flair to your WhatsApp, Discord or Telegram display name and group titles.",
  },
  {
    icon: Gamepad2,
    title: "Gamer tags",
    text: "Create a memorable nickname for games like PUBG, Free Fire, Roblox and more, where supported.",
  },
];

function AboutPage() {
  return (
    <PageShell>
      <article>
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
                  About
                </li>
              </ol>
            </nav>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              About <span className="text-gradient">StylishNameMaker</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              A free stylish text generator that helps you turn a plain name into something that
              looks great anywhere you can type.
            </p>
          </div>
        </header>

        <div className="mx-auto max-w-3xl space-y-14 px-4 py-14 sm:px-6 sm:py-16">
          <section aria-labelledby="what-title">
            <h2
              id="what-title"
              className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
            >
              What StylishNameMaker does
            </h2>
            <p className="mt-4 text-muted-foreground">
              You type a name, nickname or short phrase, and StylishNameMaker instantly shows it in{" "}
              {FONT_STYLES.length} different styles — from bold and script to gothic, bubble and
              decorated designs. Each result has its own Copy button, so you can paste it straight
              into your favorite app.
            </p>
          </section>

          <section aria-labelledby="unicode-title">
            <h2
              id="unicode-title"
              className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
            >
              How fancy text works without installing fonts
            </h2>
            <p className="mt-4 text-muted-foreground">
              The styles aren't regular fonts. They are special characters from the Unicode standard
              — the same system that powers emoji. Unicode includes complete alphabets in bold,
              script, double-struck and other forms, originally made for math and symbols. Because
              they're real characters, they keep their look when you paste them into another app.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3" aria-label="Style examples">
              {[boldScript("Taylor"), fraktur("Jordan"), doubleStruck("Riley")].map((t) => (
                <li
                  key={t}
                  className="rounded-2xl border border-border bg-card px-4 py-3 text-center text-xl shadow-card"
                >
                  {t}
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="uses-title">
            <h2
              id="uses-title"
              className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
            >
              Where people use stylish names
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {USES.map((u) => (
                <li
                  key={u.title}
                  className="rounded-2xl border border-border bg-card p-5 shadow-card"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-xl bg-brand text-primary-foreground shadow-glow"
                  >
                    <u.icon className="size-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold">{u.title}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{u.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="tips-title">
            <h2
              id="tips-title"
              className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl"
            >
              Tips for the best results
            </h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground marker:text-primary">
              <li>Keep it short. Names and nicknames look best in most styles.</li>
              <li>
                Some apps and older phones don't support every symbol. If you see boxes or question
                marks, try a different style.
              </li>
              <li>
                Screen readers may not read stylish characters clearly, so keep a plain version of
                your name where accessibility matters.
              </li>
            </ul>
          </section>

          <section className="flex flex-col items-center gap-4 rounded-3xl bg-brand px-6 py-10 text-center text-primary-foreground shadow-glow">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              Try it with your name
            </h2>
            <p className="max-w-md opacity-90">
              It's free, with no sign-up and nothing to download.
            </p>
            <Button
              asChild
              variant="soft"
              size="xl"
              className="bg-card text-primary hover:bg-card/90 hover:text-primary"
            >
              <Link to="/" hash="generator">
                <Sparkles /> Open the generator <ArrowRight />
              </Link>
            </Button>
          </section>
        </div>
      </article>
    </PageShell>
  );
}
