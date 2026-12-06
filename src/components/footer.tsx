import { ArrowUp } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { profile } from "@/data/profile";

const links = [
  { label: "LinkedIn", href: profile.linkedin, icon: FaLinkedinIn },
  { label: "GitHub", href: profile.github, icon: SiGithub },
];

/** Dark green footer, as on the original simple-porto site. */
export function Footer() {
  return (
    <footer className="mt-12 bg-forest text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 px-6 py-12">
        <ul className="flex items-center gap-8 text-sm">
          {links.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white/85 transition-colors hover:text-white"
              >
                <Icon className="size-4" />
                {label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex w-full flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/70 sm:flex-row">
          <p className="font-display">© {profile.name}</p>
          <p>Built with Next.js, Tailwind CSS &amp; a lot of jump shots</p>
          <a
            href="#"
            className="group inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
