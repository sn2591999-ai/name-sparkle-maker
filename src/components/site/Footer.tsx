import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const TOOL_LINKS = [
  { hash: "generator", label: "Stylish name generator" },
  { hash: "styles", label: "Font styles" },
  { hash: "how", label: "How it works" },
  { hash: "faq", label: "FAQ" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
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
                <Link
                  to="/"
                  hash={l.hash}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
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
          <ul className="mt-3 space-y-2">
            <li>
              <Link
                to="/stylish-names-for-boys"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Stylish names for boys
              </Link>
            </li>
            <li>
              <Link
                to="/stylish-names-for-girls"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Stylish names for girls
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Company">
          <h2 className="text-sm font-bold uppercase tracking-widest text-foreground">Company</h2>
          <ul className="mt-3 space-y-2">
            <li>
              <Link
                to="/about"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                About StylishNameMaker
              </Link>
            </li>
            <li>
              <Link
                to="/privacy"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Privacy policy
              </Link>
            </li>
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
