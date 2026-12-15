import { Link } from "@tanstack/react-router";
import { NAME_PAGES } from "@/lib/name-registry";
import { Logo } from "./Logo";

const TOOL_LINKS = [
  { hash: "generator", label: "Stylish name generator" },
  { hash: "styles", label: "Font styles" },
  { hash: "how", label: "How it works" },
  { hash: "faq", label: "FAQ" },
] as const;

const COMPANY_LINKS = [
  { to: "/about", label: "About StylishNameMaker" },
  { to: "/contact", label: "Contact us" },
  { to: "/privacy", label: "Privacy policy" },
  { to: "/terms", label: "Terms of use" },
  { to: "/disclaimer", label: "Disclaimer" },
];

const linkClass = "text-sm font-medium text-muted-foreground transition-colors hover:text-primary";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.2fr_1fr_1.6fr_1fr]">
        <div>
          <Logo />
          <p className="mt-3 max-w-xs text-sm text-muted-foreground">
            A free stylish text generator for names, bios and gamer tags.
          </p>
        </div>

        <nav aria-label="Generator">
          <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Tool</h2>
          <ul className="mt-3 space-y-2">
            {TOOL_LINKS.map((l) => (
              <li key={l.hash}>
                <Link to="/" hash={l.hash} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Name ideas">
          <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">
            Name ideas
          </h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
            {NAME_PAGES.map((p) => (
              <li key={p.slug}>
                <Link to={`/${p.slug}` as "/"} className={linkClass}>
                  {p.navLabel}
                </Link>
              </li>
            ))}
            <li>
              <Link to={"/name-ideas" as "/"} className={`${linkClass} font-semibold text-primary`}>
                All name ideas →
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Company</h2>
          <ul className="mt-3 space-y-2">
            {COMPANY_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to as "/"} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-sm text-muted-foreground sm:px-6">
          © {new Date().getFullYear()} StylishNameMaker. Made with ♡ for stylish names.
        </p>
      </div>
    </footer>
  );
}
