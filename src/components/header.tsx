"use client";

import { ArrowUpRight } from "lucide-react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";

const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "contact", label: "Contact" },
];

const sectionIds = [...nav.map((item) => item.id), "education", "hobbies"];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null);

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

export function Header({ name }: { name: string }) {
  const active = useActiveSection(sectionIds);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress }}
        className="bg-gradient-brand fixed inset-x-0 top-0 z-50 h-0.5 origin-left"
      />
      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-full border px-2 py-2 transition-all duration-300 ${
            scrolled
              ? "border-white/10 bg-ink/70 shadow-lg shadow-black/30 backdrop-blur-xl"
              : "border-transparent"
          }`}
        >
          <a href="#" className="hidden items-center gap-2.5 pl-1 text-sm font-semibold sm:inline-flex">
            <span className="bg-gradient-brand inline-flex size-8 items-center justify-center rounded-full font-mono text-[0.65rem] font-bold text-ink">
              AA
            </span>
            {name}
          </a>

          <nav aria-label="Main" className="mx-auto sm:mx-0">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.id} className={item.id === "about" ? "hidden sm:block" : undefined}>
                  <a
                    href={`#${item.id}`}
                    className={`relative isolate block rounded-full px-3 py-1.5 text-sm transition-colors ${
                      active === item.id ? "text-foreground" : "text-muted hover:text-foreground"
                    }`}
                  >
                    {active === item.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/10"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a
            href="#contact"
            className="bg-gradient-brand group hidden items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </header>
    </>
  );
}
