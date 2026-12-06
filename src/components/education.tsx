import { Award, GraduationCap, Languages } from "lucide-react";
import { certifications, education, spokenLanguages } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

function IconBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex size-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-electric">
      {children}
    </span>
  );
}

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        index="04"
        label="Education"
        title="School & certificates"
        highlight="certificates"
        description="Yes, I also study. Pretty seriously, actually."
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <Reveal className="lg:col-span-3">
          <article className="gradient-border relative h-full overflow-hidden rounded-3xl bg-card p-6 sm:p-10">
            <div aria-hidden className="absolute -top-24 -right-24 size-64 rounded-full bg-electric/10 blur-3xl" />
            <div className="relative flex items-start justify-between gap-4">
              <IconBadge>
                <GraduationCap className="size-5" />
              </IconBadge>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-muted">
                {education.period}
              </span>
            </div>
            <h3 className="relative mt-6 text-xl font-semibold sm:text-2xl">{education.school}</h3>
            <p className="relative mt-2">{education.degree}</p>
            <p className="relative text-sm text-muted">{education.minor}</p>

            <div className="relative mt-8 flex items-baseline gap-2">
              <span className="text-gradient text-6xl font-semibold tracking-tight">{education.gpa}</span>
              <span className="text-muted">/ 4.00 GPA</span>
            </div>

            <h4 className="relative mt-8 font-mono text-xs text-muted">Relevant coursework</h4>
            <ul className="relative mt-3 flex flex-wrap gap-1.5">
              {education.courses.map((course) => (
                <li
                  key={course}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-foreground/80"
                >
                  {course}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        <div className="grid gap-4 lg:col-span-2">
          <Reveal delay={0.08}>
            <article className="gradient-border h-full rounded-3xl bg-card p-6 sm:p-8">
              <IconBadge>
                <Award className="size-5" />
              </IconBadge>
              <h3 className="mt-6 text-lg font-semibold">Certifications</h3>
              <ul className="mt-5 space-y-5">
                {certifications.map((cert) => (
                  <li key={cert.name} className="border-l-2 border-pop/60 pl-4">
                    <p className="text-sm">{cert.name}</p>
                    <p className="mt-1 font-mono text-xs text-muted">
                      {cert.issuer} · {cert.date}
                    </p>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
          <Reveal delay={0.16}>
            <article className="gradient-border flex items-center gap-4 rounded-3xl bg-card p-6">
              <IconBadge>
                <Languages className="size-5" />
              </IconBadge>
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
