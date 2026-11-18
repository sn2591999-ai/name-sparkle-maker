import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { copyText } from "@/lib/clipboard";
import { CATEGORY_LABELS, type FontStyle } from "@/lib/fancy-text";

interface StyleCardProps {
  style: FontStyle;
  text: string;
  index: number;
}

export function StyleCard({ style, text, index }: StyleCardProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  async function handleCopy() {
    const ok = await copyText(text);
    if (ok) {
      setCopied(true);
      toast.success("Copied! Paste it anywhere.", { description: text });
    } else {
      toast.error("Couldn't copy automatically. Select the text and copy it manually.");
    }
  }

  return (
    <article
      className="group relative flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-card-hover animate-rise"
      style={{ animationDelay: `${Math.min(index, 12) * 35}ms` }}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="size-2 shrink-0 rounded-full bg-brand" />
          <h3 className="truncate text-sm font-bold text-foreground">{style.name}</h3>
        </div>
        <span className="shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-secondary-foreground">
          {CATEGORY_LABELS[style.category]}
        </span>
      </div>

      <p
        className="min-h-[3.5rem] select-all break-words text-2xl leading-snug text-foreground sm:text-[1.65rem]"
        style={{ fontFamily: "system-ui, 'Segoe UI Symbol', 'Noto Sans Symbols', 'Noto Sans Math', sans-serif" }}
      >
        {text}
      </p>

      <Button
        variant={copied ? "hero" : "soft"}
        size="pill"
        onClick={handleCopy}
        className="self-start"
        aria-label={`Copy ${style.name} style`}
      >
        {copied ? <Check /> : <Copy />}
        {copied ? "Copied" : "Copy"}
      </Button>
    </article>
  );
}
