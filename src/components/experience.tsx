import { experience, profile } from "@/data/profile";
import { SectionHeading } from "./section-heading";
import { TagList } from "./tag-list";

export function Experience() {
  return (
    <section id="work" aria-label="Work" className="screen">
      <div className="wrap">
        <SectionHeading title="Full-stack intern at qbit." muted="Mostly backend, some screens." />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <p className="measure text-xl leading-snug text-fg/90 lg:text-[26px] lg:leading-[1.4] lg:tracking-tight">{profile.about}</p>
          </div>

          {experience.map((job) => (
            <article
              key={job.company}
              className="card relative overflow-hidden p-6 sm:p-10 lg:col-span-6 lg:col-start-7"
            >
              <span aria-hidden className="bar-brand absolute inset-x-0 top-0 h-0.5" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-[24px] leading-tight font-medium tracking-tight lg:text-[28px]">
                  {job.role}
                </h3>
                <p className="label flex items-center gap-2">
                  {job.current && <span aria-hidden className="size-1.5 rounded-full bg-mint" />}
                  {job.period}
                </p>
              </div>
              <p className="mt-1 text-muted">
                {job.company} · {job.type}
              </p>
              <ul className="mt-8 space-y-4">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-4 leading-relaxed text-fg/85">
                    <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-mint" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <TagList items={job.stack} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
