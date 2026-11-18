export function Logo() {
  return (
    <a href="#top" className="group flex items-center gap-2.5" aria-label="StylishNameMaker home">
      <span className="grid size-9 place-items-center rounded-xl bg-brand font-serif text-xl italic text-primary-foreground shadow-glow transition-transform group-hover:-rotate-6">
        S
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-foreground">
        Stylish<span className="text-gradient">Name</span>Maker
      </span>
    </a>
  );
}
