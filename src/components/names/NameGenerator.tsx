import { useMemo, useRef, useState, type FormEvent } from "react";
import { Sparkles, Wand2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StyleCard } from "@/components/site/StyleCard";
import {
  CATEGORY_LABELS,
  FONT_STYLES,
  MAX_NAME_LENGTH,
  type StyleCategory,
} from "@/lib/fancy-text";
import type { NamePageContent } from "@/lib/name-pages";

type Filter = "all" | StyleCategory;
const FILTERS: Filter[] = ["all", ...(Object.keys(CATEGORY_LABELS) as StyleCategory[])];

export function NameGenerator({ content }: { content: NamePageContent }) {
  const [input, setInput] = useState("");
  const [name, setName] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLElement>(null);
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
      resultsRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "start",
      }),
    );
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    generate(input);
  }

  return (
    <>
      <section className="relative isolate" aria-labelledby="hero-title">
        <div className="absolute inset-0 -z-10 bg-hero" />
        <div className="mx-auto flex max-w-4xl flex-col items-center px-4 pb-16 pt-14 text-center sm:px-6 sm:pb-20 sm:pt-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary shadow-card backdrop-blur">
            <Sparkles className="size-3.5" /> {FONT_STYLES.length} copy-ready styles
          </span>
          <h1
            id="hero-title"
            className="mt-6 font-display text-4xl font-extrabold leading-tight text-foreground sm:text-6xl"
          >
            {content.heading[0]}{" "}
            <span className="font-serif font-normal italic text-gradient">
              {content.heading[1]}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            {content.intro}
          </p>
          <form
            id="generator"
            onSubmit={submit}
            className="mt-10 w-full max-w-2xl rounded-[1.75rem] border-gradient p-2 shadow-glow"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <label htmlFor="name-input" className="sr-only">
                Your name
              </label>
              <div className="relative min-w-0 flex-1">
                <input
                  id="name-input"
                  ref={inputRef}
                  value={input}
                  onChange={(event) => {
                    setInput(event.target.value);
                    if (error) setError("");
                  }}
                  maxLength={MAX_NAME_LENGTH}
                  placeholder="Enter your name…"
                  autoComplete="off"
                  spellCheck={false}
                  enterKeyHint="go"
                  aria-invalid={!!error}
                  aria-describedby="name-help"
                  className="h-16 w-full rounded-[1.35rem] bg-transparent pl-5 pr-12 font-display text-xl font-semibold text-foreground outline-none placeholder:font-medium placeholder:text-muted-foreground sm:h-[4.5rem] sm:text-2xl"
                />
                {input && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      setInput("");
                      inputRef.current?.focus();
                    }}
                    aria-label="Clear name"
                    className="absolute right-3 top-1/2 size-8 -translate-y-1/2 rounded-full text-muted-foreground"
                  >
                    <X />
                  </Button>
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
            role="alert"
            className="mt-3 min-h-5 text-sm font-semibold text-destructive"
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
            {content.sampleNames.map((sample) => (
              <Button
                key={sample}
                variant="chip"
                size="sm"
                className="rounded-full px-3.5"
                onClick={() => {
                  setInput(sample);
                  generate(sample);
                }}
              >
                {sample}
              </Button>
            ))}
          </div>
        </div>
      </section>
      {name && (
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
                className="mt-2 break-words font-display text-3xl font-extrabold sm:text-4xl"
              >
                Styles for <span className="text-gradient">{name}</span>
              </h2>
            </div>
            <p className="shrink-0 text-sm font-medium text-muted-foreground" aria-live="polite">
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
          <div key={`${name}-${filter}`} className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {styles.map((style, index) => (
              <StyleCard key={style.id} style={style} text={style.transform(name)} index={index} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
