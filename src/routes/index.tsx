import { NAME_PAGES } from "@/lib/name-registry";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useMemo, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Copy, Keyboard, Sparkles, Wand2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { StyleCard } from "@/components/site/StyleCard";
import {
  CATEGORY_LABELS,
  FONT_STYLES,
  MAX_NAME_LENGTH,
  boldScript,
  fraktur,
  doubleStruck,
  type StyleCategory,
} from "@/lib/fancy-text";
import { SITE_NAME, faqLd, jsonLd, pageHead } from "@/lib/seo";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => {
    const head = pageHead({
      path: "/",
      title: "Stylish Name Maker & Stylish Text Generator – StylishNameMaker",
      description:
        "Turn your name into 35+ stylish fonts with our free stylish text generator. Copy fancy names for Instagram, TikTok, WhatsApp, Discord and games in one tap.",
    });
    return {
      ...head,
      scripts: [
        jsonLd({
          "@context": "https://schema.org",
          "@type": "WebApplication",
          name: SITE_NAME,
          description:
            "A free stylish name maker and stylish text generator that converts names into copy-ready Unicode fonts.",
          applicationCategory: "UtilitiesApplication",
          operatingSystem: "Any",
          browserRequirements: "Requires a modern web browser",
          inLanguage: "en-US",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        }),
        faqLd(FAQS),
      ],
    };
  },
  component: Index,
});

const SAMPLE_NAMES = ["Ayesha", "Zayn", "Luna", "Hamza", "Sophia"];
type Filter = "all" | StyleCategory;
const FILTERS: Filter[] = ["all", ...(Object.keys(CATEGORY_LABELS) as StyleCategory[])];

const STEPS = [
  {
    icon: Keyboard,
    title: "Type your name",
    text: "Enter your name, nickname or gamer tag in the box.",
  },
  {
    icon: Wand2,
    title: "Hit Generate",
    text: "We instantly turn it into dozens of stylish fonts.",
  },
  {
    icon: Copy,
    title: "Copy & paste",
    text: "Tap Copy on any style and paste it wherever you like.",
  },
];

const FAQS = [
  {
    q: "Where can I use these stylish names?",
    a: "Almost anywhere that accepts text: Instagram and TikTok bios, WhatsApp, Facebook, Discord, YouTube, and game names like PUBG or Free Fire.",
  },
  {
    q: "Are these real fonts?",
    a: "They are special Unicode characters, not fonts. That's why they keep their style when you paste them into other apps — no installing needed.",
  },
  {
    q: "Why do some styles show boxes or question marks?",
    a: "A few older phones or apps don't support every symbol. If a style looks broken where you paste it, simply pick another one.",
  },
  {
    q: "Is StylishNameMaker free?",
    a: "Yes. Generate and copy as many names as you want, with no sign-up.",
  },
];

function Index() {
  const [input, setInput] = useState("");
  const [name, setName] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLElement>(null);

  const preview = name || "Your Name";
  const styles = useMemo(
    () => (filter === "all" ? FONT_STYLES : FONT_STYLES.filter((s) => s.category === filter)),
    [filter],
  );

  function generate(value: string) {
    const clean = value.trim().replace(/\s+/g, " ");
    if (!clean) {
      setError("Please type a name first.");
      inputRef.current?.focus();
      return;
    }
    setError("");
    setName(clean);
    setFilter("all");
    requestAnimationFrame(() =>
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }),
    );
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    generate(input);
  }

  function focusInput() {
    document.getElementById("generator")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 350);
  }

  return (
    <div id="top" className="min-h-screen overflow-x-clip">
      <Navbar onStart={focusInput} />

      <main id="main">
        {/* Hero + generator */}
        <section className="relative isolate" aria-labelledby="hero-title">
          <div className="absolute inset-0 -z-10 bg-hero" />
          <div className="absolute inset-0 -z-10 bg-dots [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

          {/* Floating stickers */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
          >
            <span
              className="absolute left-[6%] top-24 rounded-2xl border-gradient px-4 py-2 text-2xl text-primary shadow-card animate-float"
              style={{ ["--tilt" as string]: "-8deg" }}
            >
              {boldScript("Luna")}
            </span>
            <span
              className="absolute right-[7%] top-32 rounded-2xl border-gradient px-4 py-2 text-2xl text-pink shadow-card animate-float-slow"
              style={{ ["--tilt" as string]: "7deg" }}
            >
              {fraktur("Zayn")}
            </span>
            <span
              className="absolute bottom-24 left-[10%] rounded-2xl border-gradient px-4 py-2 text-xl text-foreground shadow-card animate-float-slow"
              style={{ ["--tilt" as string]: "5deg" }}
            >
              ★彡 {doubleStruck("Ayesha")} 彡★
            </span>
            <span
              className="absolute bottom-32 right-[9%] rounded-2xl border-gradient px-4 py-2 text-xl text-primary shadow-card animate-float"
              style={{ ["--tilt" as string]: "-5deg" }}
            >
              ꧁༺ {boldScript("Hamza")} ༻꧂
            </span>
          </div>

          <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-20 pt-14 text-center sm:px-6 sm:pb-28 sm:pt-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary shadow-card backdrop-blur">
              <Sparkles className="size-3.5" /> {FONT_STYLES.length}+ copy-ready styles
            </span>

            <h1
              id="hero-title"
              className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-foreground sm:text-6xl md:text-7xl"
            >
              Make your name look{" "}
              <span className="font-serif text-[1.12em] font-normal italic text-gradient pr-1">
                stylish
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
              Our free stylish name maker turns your name into fancy text. Type it, press Generate,
              and copy beautiful styles for your bio, chats and game profile.
            </p>

            <form
              id="generator"
              onSubmit={onSubmit}
              className="mt-10 w-full max-w-2xl rounded-[1.75rem] border-gradient p-2 shadow-glow"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <label htmlFor="name-input" className="sr-only">
                  Your name
                </label>
                <div className="relative flex-1">
                  <input
                    id="name-input"
                    ref={inputRef}
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                      if (error) setError("");
                    }}
                    maxLength={MAX_NAME_LENGTH}
                    placeholder="Enter your name…"
                    autoComplete="off"
                    className="h-16 w-full rounded-[1.35rem] bg-transparent pl-5 pr-12 font-display text-xl font-semibold text-foreground outline-none placeholder:font-medium placeholder:text-muted-foreground sm:h-[4.5rem] sm:text-2xl"
                    aria-invalid={!!error}
                    aria-describedby="name-help"
                    enterKeyHint="go"
                    spellCheck={false}
                  />
                  {input && (
                    <button
                      type="button"
                      onClick={() => {
                        setInput("");
                        inputRef.current?.focus();
                      }}
                      className="absolute right-3 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
                      aria-label="Clear name"
                    >
                      <X className="size-4" />
                    </button>
                  )}
                </div>
                <Button
                  type="submit"
                  variant="hero"
                  size="xl"
                  className="h-14 sm:h-[4.25rem] sm:px-9 sm:text-lg"
                >
                  <Wand2 /> Generate
                </Button>
              </div>
            </form>

            <p
              id="name-help"
              className="mt-3 min-h-5 text-sm font-semibold text-destructive"
              role="alert"
            >
              {error}
            </p>

            <div
              className="mt-2 flex flex-wrap items-center justify-center gap-2"
              role="group"
              aria-labelledby="try-label"
            >
              <span id="try-label" className="text-sm font-medium text-muted-foreground">
                Try:
              </span>
              {SAMPLE_NAMES.map((n) => (
                <Button
                  key={n}
                  type="button"
                  variant="chip"
                  size="sm"
                  className="rounded-full px-3.5"
                  onClick={() => {
                    setInput(n);
                    generate(n);
                  }}
                >
                  {n}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section
          id="styles"
          ref={resultsRef}
          aria-labelledby="styles-title"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-pink">
                Your stylish names
              </p>
              <h2
                id="styles-title"
                className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
              >
                {name ? (
                  <>
                    Styles for <span className="text-gradient">{name}</span>
                  </>
                ) : (
                  "Pick a style you love"
                )}
              </h2>
            </div>
            <p className="text-sm font-medium text-muted-foreground" aria-live="polite">
              {styles.length} styles · tap Copy to use
            </p>
          </div>

          <div className="-mx-4 mt-6 overflow-x-auto px-4 py-3 sm:mx-0 sm:overflow-visible sm:px-0">
            <div
              className="flex w-max gap-2 sm:w-auto sm:flex-wrap"
              role="group"
              aria-label="Filter styles"
            >
              {FILTERS.map((f) => (
                <Button
                  key={f}
                  variant="chip"
                  size="pill"
                  aria-pressed={filter === f}
                  data-active={filter === f}
                  onClick={() => setFilter(f)}
                >
                  {f === "all" ? "All styles" : CATEGORY_LABELS[f]}
                </Button>
              ))}
            </div>
          </div>

          {!name && (
            <div className="mt-6 flex flex-col items-start justify-between gap-3 rounded-2xl bg-soft p-4 sm:flex-row sm:items-center">
              <p className="text-sm font-medium text-secondary-foreground">
                These are previews. Enter your name above to make them yours.
              </p>
              <Button variant="soft" size="pill" className="bg-card" onClick={focusInput}>
                Enter my name <ArrowRight />
              </Button>
            </div>
          )}

          <div key={`${name}-${filter}`} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {styles.map((s, i) => (
              <StyleCard key={s.id} style={s} text={s.transform(preview)} index={i} />
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="bg-soft" aria-labelledby="how-title">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <p className="text-center text-sm font-bold uppercase tracking-widest text-pink">
              How it works
            </p>
            <h2
              id="how-title"
              className="mt-2 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
            >
              Stylish in three taps
            </h2>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {STEPS.map((s, i) => (
                <li
                  key={s.title}
                  className="relative rounded-2xl border border-border bg-card p-6 shadow-card"
                >
                  <span
                    aria-hidden="true"
                    className="absolute right-5 top-4 font-serif text-5xl italic text-gradient opacity-70"
                  >
                    0{i + 1}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-12 place-items-center rounded-xl bg-brand text-primary-foreground shadow-glow"
                  >
                    <s.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{s.title}</h3>
                  <p className="mt-2 text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Name ideas */}
        <section
          id="name-ideas"
          aria-labelledby="ideas-title"
          className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <p className="text-center text-sm font-bold uppercase tracking-widest text-pink">
            Name ideas
          </p>
          <h2
            id="ideas-title"
            className="mt-2 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Ready-made names for every app and game
          </h2>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {NAME_PAGES.map((page) => (
              <li key={page.slug}>
                <Link
                  to={`/${page.slug}` as "/"}
                  className="flex h-full flex-col rounded-2xl border border-border bg-card p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover"
                >
                  <span className="font-display font-bold text-foreground">{page.navLabel}</span>
                  <span className="mt-1 text-sm text-muted-foreground">{page.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* FAQ */}
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20"
        >
          <p className="text-center text-sm font-bold uppercase tracking-widest text-pink">FAQ</p>
          <h2
            id="faq-title"
            className="mt-2 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
          >
            Questions, answered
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
          <p className="mt-5 text-center text-sm text-muted-foreground">
            Curious how fancy text works?{" "}
            <Link
              to="/about"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              Learn more about StylishNameMaker
            </Link>
            .
          </p>

          <div className="mt-12 flex flex-col items-center gap-4 rounded-3xl bg-brand px-6 py-10 text-center text-primary-foreground shadow-glow">
            <h3 className="font-display text-2xl font-extrabold sm:text-3xl">
              Ready to stand out?
            </h3>
            <p className="max-w-md opacity-90">Your new favourite name is one click away.</p>
            <Button
              variant="soft"
              size="xl"
              className="bg-card text-primary hover:bg-card/90 hover:text-primary"
              onClick={focusInput}
            >
              <Sparkles /> Create my stylish name
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
