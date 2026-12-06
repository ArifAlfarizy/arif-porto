import { experience } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { TagList } from "./tag-list";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading index="01" label="Experience" title="Where I get paid to code"
        description="Real users, real code reviews, real deadlines." />

      <ol className="relative space-y-8 border-l border-border pl-8 sm:pl-10">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`} className="relative">
            <span
              aria-hidden
              className="absolute top-7 -left-[calc(2rem+5px)] flex size-2.5 sm:-left-[calc(2.5rem+5px)]"
            >
              {job.current && (
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50" />
              )}
              <span className="relative inline-flex size-2.5 rounded-full bg-accent ring-4 ring-background" />
            </span>

            <Reveal>
              <article className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/20 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent font-display text-lg font-bold text-background">
                      {job.company.charAt(0)}
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold">{job.role}</h3>
                      <p className="text-sm text-muted">
                        {job.company} · {job.type}
                      </p>
                    </div>
                  </div>
                  <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
                    {job.period}
                  </p>
                </div>

                <ul className="mt-6 space-y-2 text-sm leading-relaxed text-muted">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-px w-3 shrink-0 bg-accent" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <TagList items={job.stack} />
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
