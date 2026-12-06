import { experience } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { TagList } from "./tag-list";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        index="01"
        label="Experience"
        title="Where I get paid to code"
        highlight="code"
        description="Real users, real code reviews, real deadlines."
      />

      <ol className="space-y-6">
        {experience.map((job) => (
          <li key={`${job.company}-${job.period}`}>
            <Reveal>
              <article className="gradient-border group relative grid grid-cols-1 gap-8 overflow-hidden rounded-3xl bg-card p-6 sm:p-10 lg:grid-cols-[16rem_1fr]">
                <div
                  aria-hidden
                  className="absolute -bottom-32 -left-24 size-72 rounded-full bg-pop/10 blur-3xl"
                />

                <div className="relative">
                  <span className="bg-gradient-brand inline-flex size-14 items-center justify-center rounded-2xl text-2xl font-bold text-ink">
                    {job.company.charAt(0)}
                  </span>
                  <p className="mt-5 text-2xl font-semibold">{job.company}</p>
                  <p className="mt-1 text-sm text-muted">{job.type}</p>
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted">
                    {job.current && (
                      <span className="relative flex size-1.5">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-pop opacity-70" />
                        <span className="relative inline-flex size-1.5 rounded-full bg-pop" />
                      </span>
                    )}
                    {job.period}
                  </p>
                </div>

                <div className="relative">
                  <h3 className="text-xl font-semibold sm:text-2xl">{job.role}</h3>
                  <ul className="mt-5 space-y-3 leading-relaxed text-muted">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span aria-hidden className="bg-gradient-brand mt-2.5 h-px w-4 shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7">
                    <TagList items={job.stack} />
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
