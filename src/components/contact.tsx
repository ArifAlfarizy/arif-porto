import { ArrowUpRight } from "lucide-react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { profile } from "@/data/profile";
import { CopyEmail } from "./copy-email";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card px-6 py-16 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden
            className="dot-grid absolute inset-0 mask-[radial-gradient(ellipse_at_center,black_10%,transparent_70%)]"
          />
          <div
            aria-hidden
            className="absolute -bottom-24 left-1/2 h-64 w-[32rem] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
          />

          <div className="relative">
            <p className="flex items-center justify-center gap-3 font-mono text-xs text-muted">
              <span className="text-accent">05</span>
              <span className="h-px w-8 bg-border" />
              Contact
            </p>
            <h2 className="mx-auto mt-4 max-w-xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Have a role or project in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-muted">
              I&apos;m open to internships, freelance work and collaboration. Email is the fastest
              way to reach me.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
              >
                Send an email
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <CopyEmail email={profile.email} />
            </div>

            <div className="mt-8 flex items-center justify-center gap-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-subtle hover:text-foreground"
              >
                <SiGithub className="size-4" /> GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-subtle hover:text-foreground"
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
