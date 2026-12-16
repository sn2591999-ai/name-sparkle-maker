import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, Copy, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PageShell } from "@/components/site/PageShell";
import { NameGenerator } from "@/components/names/NameGenerator";
import { copyText } from "@/lib/clipboard";
import type { NameIdea, NamePageContent } from "@/lib/name-pages";
import { relatedNamePages } from "@/lib/name-registry";

const SYMBOL_FONT = {
  fontFamily: "system-ui, 'Segoe UI Symbol', 'Noto Sans Symbols', 'Noto Sans Math', sans-serif",
};

export function IdeaCard({ idea, index }: { idea: NameIdea; index: number }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  async function handleCopy() {
    if (await copyText(idea.text)) {
      setCopied(true);
      toast.success("Copied! Paste it anywhere.", { description: idea.text });
    } else {
      toast.error("Couldn't copy automatically. Select the text and copy it manually.");
    }
  }

  return (
    <li
      className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover animate-rise"
      style={{ animationDelay: `${Math.min(index, 12) * 35}ms` }}
    >
      <div className="min-w-0">
        <p
          className="select-all break-words text-xl leading-snug text-foreground"
          style={SYMBOL_FONT}
        >
          {idea.text}
        </p>
        <p className="mt-1 truncate text-xs font-medium text-muted-foreground">{idea.name}</p>
      </div>
      <Button
        variant={copied ? "hero" : "soft"}
        size="pill"
        onClick={handleCopy}
        className="shrink-0"
        aria-label={`Copy ${idea.name}`}
      >
        {copied ? <Check /> : <Copy />}
        {copied ? "Copied" : "Copy"}
      </Button>
    </li>
  );
}

export function NamePage({ content }: { content: NamePageContent }) {
  const related = relatedNamePages(content.slug);
  const groups = content.groups.map((g) => ({
    label: g.label,
    ideas: content.ideas.filter((idea) => idea.category === g.label),
  }));

  return (
    <PageShell>
      <NameGenerator content={content} />

      <section
        id="ideas"
        aria-labelledby="ideas-title"
        className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
      >
        <p className="text-center text-sm font-bold uppercase tracking-widest text-pink">
          Ready-made ideas
        </p>
        <h2
          id="ideas-title"
          className="mt-2 text-center font-display text-3xl font-extrabold tracking-tight sm:text-4xl"
        >
          {content.ideas.length} {content.ideasHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted-foreground">
          Tap Copy on any name you like, or type your own name in the generator above.
        </p>
        <div className="mt-10 space-y-12">
          {groups.map(({ label, ideas }) => {
            return (
              <div key={label}>
                <h3 className="font-display text-2xl font-bold">{label}</h3>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {ideas.map((idea, index) => (
                    <IdeaCard key={idea.name} idea={idea} index={index} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <article
        aria-label={`Guide: ${content.navLabel}`}
        className="border-t border-border/60 bg-card/40"
      >
        <div className="mx-auto max-w-3xl space-y-12 px-4 py-16 sm:px-6 sm:py-20">
          {content.guide.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
                {section.title}
              </h2>
              <p className="mt-4 text-muted-foreground">{section.intro}</p>
              {section.subsections.map((sub) => (
                <div key={sub.title} className="mt-6">
                  <h3 className="font-display text-lg font-bold">{sub.title}</h3>
                  <p className="mt-2 text-muted-foreground">{sub.text}</p>
                </div>
              ))}
            </section>
          ))}
        </div>
      </article>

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
          {content.faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              value={`q${i}`}
              className={i === content.faqs.length - 1 ? "border-b-0" : ""}
            >
              <AccordionTrigger className="py-5 text-left font-display text-base font-bold hover:text-primary hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      <section
        aria-labelledby="more-title"
        className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20"
      >
        <div className="rounded-3xl bg-brand px-6 py-10 text-primary-foreground shadow-glow sm:px-10">
          <h2
            id="more-title"
            className="text-center font-display text-2xl font-extrabold sm:text-3xl"
          >
            Looking for more name ideas?
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {related.map((page) => (
              <li key={page.slug}>
                <Link
                  to={`/${page.slug}` as "/"}
                  className="flex h-full flex-col rounded-2xl bg-card p-5 text-foreground shadow-card transition-transform hover:-translate-y-1"
                >
                  <span className="font-display text-lg font-bold text-primary">
                    {page.navLabel}
                  </span>
                  <span className="mt-1.5 text-sm text-muted-foreground">{page.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              variant="soft"
              size="xl"
              className="bg-card text-primary hover:bg-card/90 hover:text-primary"
            >
              <Link to={"/name-ideas" as "/"}>
                <Sparkles /> All name ideas <ArrowRight />
              </Link>
            </Button>
            <Button
              asChild
              variant="soft"
              size="xl"
              className="bg-card text-primary hover:bg-card/90 hover:text-primary"
            >
              <Link to="/" hash="generator">
                Stylish name generator
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
