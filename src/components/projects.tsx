import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { SiGithub } from "react-icons/si";
import { projects, type Project } from "@/data/profile";
import { ArchitectureDiagram } from "./architecture-diagram";
import { BrowserFrame } from "./browser-frame";
import { RouteList } from "./route-list";
import { SectionHeading } from "./section-heading";
import { TagList } from "./tag-list";
import { tones } from "./tones";

function ProjectVisual({ project }: { project: Project }) {
  const { visual } = project;

  if (visual.kind === "image") {
    return (
      <a
        href={`https://${visual.url}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Try ${project.name}`}
        className="lift block rounded-[var(--r-lg)]"
      >
        <BrowserFrame url={visual.url}>
          <div className="overflow-hidden">
            <Image
              src={visual.src}
              alt={visual.alt}
              placeholder="blur"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="zoom block h-auto w-full"
            />
          </div>
        </BrowserFrame>
      </a>
    );
  }

  if (visual.kind === "architecture") {
    return (
      <div className="card p-4 sm:p-8">
        <ArchitectureDiagram />
      </div>
    );
  }

  return <RouteList />;
}

function ProjectRow({ project }: { project: Project }) {
  const tone = tones[project.tone];
  const live = project.visual.kind === "image";

  return (
    <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-5">
        <div className="flex flex-wrap items-center gap-3">
          <p className={`flex items-center gap-2 text-[13px] font-medium ${tone.text}`}>
            <span aria-hidden className={`size-1.5 rounded-full ${tone.bg}`} />
            {project.tagline}
          </p>
          {live && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-2.5 py-0.5 text-[13px] font-medium text-mint">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-60 [animation-iteration-count:3]" />
                <span className="relative inline-flex size-1.5 rounded-full bg-mint" />
              </span>
              Live
            </span>
          )}
        </div>
        <h3 className="mt-2 text-[24px] leading-tight font-medium tracking-tight lg:text-[28px]">
          {project.name}
        </h3>
        <p className="measure mt-4 text-lg leading-relaxed text-fg/85">{project.summary}</p>
        <ul className="mt-6 space-y-3">
          {project.points.map((point) => (
            <li key={point} className="flex gap-4 leading-relaxed text-fg/80">
              <span aria-hidden className={`mt-[0.75em] h-px w-3 shrink-0 ${tone.bg}`} />
              {point}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <TagList items={project.stack} />
        </div>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {project.links.map((link) => {
            const isSource = link.label === "Source";
            return (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {isSource && <SiGithub className="size-4" />}
                {isSource ? "Read the source" : `Try ${project.name}`}
                {!isSource && <ArrowUpRight className="size-4" />}
              </a>
            );
          })}
        </div>
      </div>

      <div className="relative isolate lg:col-span-6 lg:col-start-7">
        {/* The project's colour as a soft light behind its visual. */}
        <div
          aria-hidden
          className="absolute -inset-x-4 -inset-y-10 -z-10 blur-2xl lg:-inset-10"
          style={{ background: `radial-gradient(closest-side, ${tone.glow}, transparent)` }}
        />
        <ProjectVisual project={project} />
      </div>
    </article>
  );
}

/** Two screens: the heading and the first project, then the second project. */
function ProjectSection({
  id,
  label,
  title,
  muted,
  items,
}: {
  id: string;
  label: string;
  title: string;
  muted: string;
  items: Project[];
}) {
  return (
    <section id={id} aria-label={label} className="overflow-x-clip">
      {items.map((project, i) => (
        <div key={project.name} className="screen">
          <div className="wrap">
            {i === 0 && (
              <div className="mb-12">
                <SectionHeading title={title} muted={muted} />
              </div>
            )}
            <ProjectRow project={project} />
          </div>
        </div>
      ))}
    </section>
  );
}

export function Projects() {
  const live = projects.filter((p) => p.visual.kind === "image");
  const systems = projects.filter((p) => p.visual.kind !== "image");

  return (
    <>
      <ProjectSection
        id="projects"
        label="Projects"
        title="Projects you can try in a browser."
        muted="Job Radar and Mary are both live."
        items={live}
      />
      <ProjectSection
        id="systems"
        label="Backend systems"
        title="Backend systems on GitHub."
        muted="Both repositories are public."
        items={systems}
      />
    </>
  );
}
