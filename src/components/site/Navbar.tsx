import { Link } from "@tanstack/react-router";
import { Menu, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "./Logo";

type NavLink = {
  label: string;
  to: "/" | "/about" | "/stylish-names-for-boys" | "/stylish-names-for-girls";
  hash?: string;
};

const LINKS: NavLink[] = [
  { to: "/", hash: "generator", label: "Generator" },
  { to: "/", hash: "styles", label: "Font Styles" },
  { to: "/", hash: "how", label: "How it works" },
  { to: "/stylish-names-for-boys", label: "Boys Names" },
  { to: "/stylish-names-for-girls", label: "Girls Names" },
  { to: "/", hash: "faq", label: "FAQ" },
  { to: "/about", label: "About" },
];

/**
 * On the home page `onStart` focuses the name box; on other pages the
 * "Style my name" button links back to the generator instead.
 */
export function Navbar({ onStart }: { onStart?: () => void }) {
  const startButton = (className: string, size: "pill" | "xl") =>
    onStart ? (
      <Button variant="hero" size={size} className={className} onClick={onStart}>
        <Sparkles /> Style my name
      </Button>
    ) : (
      <Button asChild variant="hero" size={size} className={className}>
        <Link to="/" hash="generator">
          <Sparkles /> Style my name
        </Link>
      </Button>
    );

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/75 backdrop-blur-xl">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6"
      >
        <Logo />

        <ul className="hidden items-center gap-0.5 lg:flex">
          {LINKS.map((l) => (
            <li key={l.label}>
              <Link
                to={l.to}
                {...(l.hash ? { hash: l.hash } : {})}
                className="rounded-full px-3 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-primary"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          {startButton("hidden sm:inline-flex", "pill")}

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="soft" size="icon" className="lg:hidden" aria-label="Open menu">
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 bg-background">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="mt-2">
                <Logo />
              </div>
              <ul className="mt-8 flex flex-col gap-1">
                {LINKS.map((l) => (
                  <li key={l.label}>
                    <SheetClose asChild>
                      <Link
                        to={l.to}
                        {...(l.hash ? { hash: l.hash } : {})}
                        className="block rounded-xl px-4 py-3 font-semibold text-foreground transition-colors hover:bg-secondary hover:text-primary"
                      >
                        {l.label}
                      </Link>
                    </SheetClose>
                  </li>
                ))}
              </ul>
              <SheetClose asChild>{startButton("mt-6 w-full", "xl")}</SheetClose>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
