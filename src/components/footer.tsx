import { ArrowUp } from "lucide-react";

export function Footer({ name }: { name: string }) {
  return (
    <footer className="mx-auto max-w-5xl px-6">
      <div className="flex flex-col items-center justify-between gap-4 border-t border-border py-8 text-xs text-muted sm:flex-row">
        <p>
          {name} · Built with Next.js, Tailwind CSS &amp; Motion
        </p>
        <a
          href="#about"
          className="group inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
        >
          Back to top
          <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
