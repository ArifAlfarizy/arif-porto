import { Award, GraduationCap, Languages } from "lucide-react";
import { certifications, education, spokenLanguages } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading
        index="04"
        label="Education"
        title="School & certificates"
        description="Yes, I also study. Pretty seriously, actually."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <article className="h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-subtle text-accent">
                <GraduationCap className="size-5" />
              </span>
              <span className="rounded-full border border-border px-3 py-1 font-mono text-xs text-muted">
                {education.period}
              </span>
            </div>
            <h3 className="mt-6 text-lg font-semibold">{education.school}</h3>
            <p className="mt-1 text-sm">{education.degree}</p>
            <p className="text-sm text-muted">{education.minor}</p>

            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-4xl font-semibold tracking-tight">{education.gpa}</span>
              <span className="text-sm text-muted">/ 4.00 GPA</span>
            </div>

            <h4 className="mt-8 font-mono text-xs text-muted">Relevant coursework</h4>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {education.courses.map((course) => (
                <li
                  key={course}
                  className="rounded-md border border-border bg-subtle px-2 py-1 text-xs text-muted"
                >
                  {course}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <div className="grid gap-4 lg:col-span-2">
          <Reveal delay={0.08}>
            <article className="h-full rounded-2xl border border-border bg-card p-6 sm:p-8">
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-subtle text-accent">
                <Award className="size-5" />
              </span>
              <h3 className="mt-6 font-semibold">Certifications</h3>
              <ul className="mt-4 space-y-4">
                {certifications.map((cert) => (
                  <li key={cert.name} className="text-sm">
                    <p>{cert.name}</p>
                    <p className="mt-0.5 font-mono text-xs text-muted">
                      {cert.issuer} · {cert.date}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.16}>
            <article className="flex items-center gap-4 rounded-2xl border border-border bg-card p-6">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-subtle text-accent">
                <Languages className="size-5" />
              </span>
              <div>
                <h3 className="text-sm font-semibold">Languages</h3>
                <p className="text-sm text-muted">{spokenLanguages.join(" · ")}</p>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
