import { Link } from "@tanstack/react-router";

export function Logo() {
  return (
    <Link to="/" hash="top" className="group flex items-center gap-2.5" aria-label="StylishNameMaker home">
      <span
        aria-hidden="true"
        className="grid size-9 place-items-center rounded-xl bg-brand font-serif text-xl italic text-primary-foreground shadow-glow transition-transform group-hover:-rotate-6"
      >
        S
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-foreground">
        Stylish<span className="text-gradient">Name</span>Maker
      </span>
    </Link>
  );
}
