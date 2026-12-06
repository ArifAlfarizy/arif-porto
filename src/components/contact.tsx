import { ArrowUpRight } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { profile } from "@/data/profile";
import { CopyEmail } from "./copy-email";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="gradient-border relative overflow-hidden rounded-[2rem] bg-card px-6 py-20 text-center sm:px-12 sm:py-28">
          <div aria-hidden className="grid-lines absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_10%,transparent_70%)]" />
          <div
            aria-hidden
            className="animate-aurora absolute -top-32 -left-20 size-96 rounded-full bg-electric/25 blur-[110px]"
          />
          <div
            aria-hidden
            className="animate-aurora absolute -right-20 -bottom-32 size-96 rounded-full bg-pop/25 blur-[110px] [animation-delay:-9s]"
          />

          <div className="relative">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted">
              <span className="bg-gradient-brand size-1.5 rounded-full" />
              <span className="text-foreground">06</span>
              <span className="text-white/20">/</span>
              Contact
            </p>
            <h2 className="mx-auto mt-6 max-w-3xl text-5xl font-semibold tracking-tight sm:text-7xl">
              Get in <span className="text-gradient">touch</span>
            </h2>
            <p className="mx-auto mt-6 max-w-lg text-lg font-medium text-foreground/90">
              Got a role, a project, or a 1-on-1 challenge?
            </p>
            <p className="mx-auto mt-3 max-w-lg leading-relaxed text-muted">
              I&apos;m open to internships, freelance work and collaboration. Wanna see me shoot a
              ball like Curry? Let&apos;s talk on email first — we can discuss APIs after we hoop.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${profile.email}`}
                className="bg-gradient-brand group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold text-ink shadow-lg shadow-electric/25 transition-transform hover:-translate-y-0.5"
              >
                Contact me
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <CopyEmail email={profile.email} />
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
              >
                <SiGithub className="size-4" /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-white/5 hover:text-foreground"
              >
                <FaLinkedinIn className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
