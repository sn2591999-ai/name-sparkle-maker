import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { PageShell } from "./PageShell";

export interface SimpleSection {
  id: string;
  title: string;
  body: ReactNode;
}

interface SimplePageProps {
  title: string;
  updated?: { iso: string; label: string };
  intro: ReactNode;
  sections: SimpleSection[];
  children?: ReactNode;
}

/** Text page layout shared by Contact, Terms and Disclaimer (matches the Privacy page). */
export function SimplePage({ title, updated, intro, sections, children }: SimplePageProps) {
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
              {title}
            </li>
          </ol>
        </nav>
        <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
          {title}
        </h1>
        {updated && (
          <p className="mt-3 text-sm text-muted-foreground">
            Last updated: <time dateTime={updated.iso}>{updated.label}</time>
          </p>
        )}
        <div className="mt-6 text-muted-foreground">{intro}</div>
        {children}
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.id} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className="font-display text-xl font-bold sm:text-2xl">
                {s.title}
              </h2>
              <div className="mt-2 text-muted-foreground">{s.body}</div>
            </section>
          ))}
        </div>
      </article>
    </PageShell>
  );
}
