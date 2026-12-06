"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useScroll, useSpring } from "motion/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const nav = [
  { id: "about", label: "About", hideOnMobile: true },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      // A thin band around the middle of the viewport decides the active section.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

const sectionIds = [...nav.map((item) => item.id), "education"];

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Toggle color theme"
      className="relative inline-flex size-9 items-center justify-center rounded-full border border-border bg-card/80 text-muted backdrop-blur transition-colors hover:text-foreground"
    >
      {/* Both icons render; CSS picks one, so server and client markup match. */}
      <Sun className="size-4 scale-100 rotate-0 transition-transform duration-300 dark:scale-0 dark:-rotate-90" />
      <Moon className="absolute size-4 scale-0 rotate-90 transition-transform duration-300 dark:scale-100 dark:rotate-0" />
    </button>
  );
}

export function Header({ name }: { name: string }) {
  const active = useActiveSection(sectionIds);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-accent"
      />
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <a
            href="#"
            className="hidden items-center gap-2 rounded-full border border-border bg-card/80 py-1 pr-4 pl-1 font-display text-xs font-bold shadow-sm backdrop-blur sm:inline-flex"
          >
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-accent font-display text-[0.6rem] text-background">
              AA
            </span>
            {name}
          </a>

          <nav
            aria-label="Main"
            className="rounded-full border border-border bg-card/80 p-1 shadow-sm backdrop-blur"
          >
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.id} className={item.hideOnMobile ? "hidden sm:block" : undefined}>
                  <a
                    href={`#${item.id}`}
                    className={`relative isolate block rounded-full px-3 py-1.5 text-sm transition-colors ${
                      active === item.id ? "text-accent" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {active === item.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-accent/12"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ThemeToggle />
        </div>
      </header>
    </>
  );
}
