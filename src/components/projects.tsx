import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "@/data/profile";
import { ArchitectureDiagram } from "./architecture-diagram";
import { BrowserFrame } from "./browser-frame";
import { Reveal } from "./reveal";
import { RouteList } from "./route-list";
import { SectionHeading } from "./section-heading";
import { TagList } from "./tag-list";

function ProjectVisual({ project }: { project: Project }) {
  const { visual } = project;
  const lift = "transition-transform duration-500 ease-out group-hover:-translate-y-1.5";

  if (visual.kind === "image") {
    return (
      <a
        href={`https://${visual.url}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name}`}
        className={`block ${lift}`}
      >
        <BrowserFrame url={visual.url}>
          <div className="aspect-[16/10] overflow-hidden">
            <Image
              src={visual.src}
              alt={visual.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          </div>
        </BrowserFrame>
      </a>
    );
  }

  if (visual.kind === "architecture") {
    return (
      <div className={`rounded-xl border border-white/10 bg-card p-2 shadow-2xl shadow-black/50 ${lift}`}>
        <ArchitectureDiagram />
      </div>
    );
  }

  return (
    <div className={lift}>
      <RouteList />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;

  return (
    <Reveal>
      <article className="gradient-border group grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl bg-card p-4 sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8">
        {/* Visual sits on a soft blue → cantaloupe glow */}
        <div
          className={`relative overflow-hidden rounded-2xl border border-white/5 bg-subtle ${
            project.visual.kind === "architecture" ? "p-2 sm:p-5" : "p-5 sm:p-8"
          } ${flipped ? "lg:order-2" : ""}`}
        >
          <div aria-hidden className="dot-grid absolute inset-0" />
          <div
            aria-hidden
            className="absolute -top-16 -left-16 size-56 rounded-full bg-electric/25 blur-3xl transition-transform duration-700 group-hover:translate-x-6"
          />
          <div
            aria-hidden
            className="absolute -right-16 -bottom-16 size-56 rounded-full bg-pop/20 blur-3xl transition-transform duration-700 group-hover:-translate-x-6"
          />
          <div className="relative">
            <ProjectVisual project={project} />
          </div>
        </div>

        <div className="px-2 pb-2 sm:px-0 lg:py-4">
          <p className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="text-gradient font-semibold">{String(index + 1).padStart(2, "0")}</span>
            <span className="h-px w-6 bg-white/15" />
            {project.tagline}
          </p>
          <h3 className="mt-4 text-3xl font-semibold tracking-tight">{project.name}</h3>
          <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>

          <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
            {project.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden className="bg-gradient-brand mt-2 h-px w-4 shrink-0" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <TagList items={project.stack} />
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.links.map((link) => {
              const isSource = link.href.includes("github.com");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group/link inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5 ${
                    isSource
                      ? "border border-white/15 bg-white/5 hover:bg-white/10"
                      : "bg-gradient-brand text-ink"
                  }`}
                >
                  {isSource && <SiGithub className="size-4" />}
                  {link.label}
                  <ArrowUpRight className="size-4 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                </a>
              );
            })}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        index="02"
        label="Projects"
        title="Stuff I've built"
        highlight="built"
        description="Mostly backends — the part of the app nobody notices until it breaks. Mine try very hard not to."
      />
      <div className="space-y-8">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
