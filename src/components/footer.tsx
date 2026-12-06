import { ArrowUp } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { profile } from "@/data/profile";

const links = [
  { label: "GitHub", href: profile.github, icon: SiGithub },
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
];

export function Footer() {
  return (
    <footer className="relative mt-12 overflow-hidden border-t border-white/5">
      <div aria-hidden className="bg-gradient-brand absolute inset-x-0 top-0 h-px opacity-60" />
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-14 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-2xl font-semibold tracking-tight">
            M. Arif <span className="text-gradient">{profile.shortName}</span>
          </p>
          <p className="mt-2 text-sm text-muted">Built with Next.js, Tailwind CSS &amp; a lot of jump shots.</p>
        </div>
        <div className="flex flex-col gap-4 sm:items-end">
          <ul className="flex items-center gap-2">
            {links.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-muted transition-colors hover:bg-white/10 hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#"
            className="group inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-foreground"
          >
            © {profile.name} · Back to top
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
