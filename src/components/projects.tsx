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

  if (visual.kind === "image") {
    return (
      <a
        href={`https://${visual.url}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.name}`}
        className="block transition-transform duration-500 ease-out group-hover:-translate-y-1"
      >
        <BrowserFrame url={visual.url}>
          <div className="aspect-[16/10] overflow-hidden">
            <Image
              src={visual.src}
              alt={visual.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 512px, 100vw"
              className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </BrowserFrame>
      </a>
    );
  }

  if (visual.kind === "architecture") {
    return (
      <div className="rounded-xl border border-border bg-card p-2 shadow-xl shadow-black/5 transition-transform duration-500 ease-out group-hover:-translate-y-1 dark:shadow-black/40">
        <ArchitectureDiagram />
      </div>
    );
  }

  return (
    <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
      <RouteList />
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const flipped = index % 2 === 1;

  return (
    <Reveal>
      <article className="group grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-border bg-card/50 p-4 transition-colors hover:border-foreground/20 sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8">
        <div
          className={`dot-grid relative rounded-2xl bg-subtle ${
            project.visual.kind === "architecture" ? "p-2 sm:p-4" : "p-5 sm:p-8"
          } ${flipped ? "lg:order-2" : ""}`}
        >
          <ProjectVisual project={project} />
        </div>

        <div className="px-2 pb-2 sm:px-0 lg:py-4">
          <p className="flex items-center gap-3 font-mono text-xs text-muted">
            <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
            {project.tagline}
          </p>
          <h3 className="mt-3 font-display text-xl font-bold tracking-tight">{project.name}</h3>
          <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>

          <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted">
            {project.points.map((point) => (
              <li key={point} className="flex gap-3">
                <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-accent" />
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <TagList items={project.stack} />
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.links.map((link) => {
              const isSource = link.href.includes("github.com");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/link inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-colors hover:border-foreground/30"
                >
                  {isSource && <SiGithub className="size-4" />}
                  {link.label}
                  <ArrowUpRight className="size-4 text-muted transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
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
    <section id="projects" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading
        index="02"
        label="Projects"
        title="Stuff I've built"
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
