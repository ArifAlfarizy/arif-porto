"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { Mark } from "./mark";
import { navItems } from "./nav-items";

export function Header() {
  const [open, setOpen] = useState(false);

  // Lock the page behind the open menu sheet; Escape closes it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-10 border-b border-line bg-bg/75 backdrop-blur-xl">
      <div className="wrap relative flex h-[var(--nav)] items-center justify-between gap-6">
        <a
          href="#top"
          className="absolute top-2 left-0 z-20 -translate-y-20 rounded-[var(--r-sm)] bg-accent px-4 py-2 text-sm font-medium text-bg focus:translate-y-0"
        >
          Skip to content
        </a>

        <a href="#top" className="flex items-center gap-3 text-[17px] font-medium tracking-tight">
          <Mark />
          {profile.name}
        </a>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="link text-[15px] font-medium text-muted hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary hidden sm:inline-flex">
            Email me
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-sheet"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="btn btn-secondary w-11 px-0 lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="menu-sheet"
          className="fixed inset-x-0 top-[var(--nav)] bottom-0 bg-bg lg:hidden"
          onClick={() => setOpen(false)}
        >
          <nav aria-label="Menu" className="wrap pt-4">
            <ul>
              {navItems.map((item) => (
                <li key={item.id} className="border-b border-line">
                  <a href={`#${item.id}`} className="flex h-14 items-center text-xl font-medium">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href={`mailto:${profile.email}`} className="btn btn-primary mt-8 w-full">
              Email me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
