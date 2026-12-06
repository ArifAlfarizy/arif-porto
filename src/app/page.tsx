import { Header } from "@/components/header";
import { Section } from "@/components/section";
import { TagList } from "@/components/tag-list";
import { TextLink } from "@/components/text-link";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
  spokenLanguages,
} from "@/data/profile";

export default function Home() {
  return (
    <>
      <Header name={profile.name} />

      <main className="mx-auto max-w-3xl px-6">
        {/* Overview */}
        <section className="pt-20 pb-16 sm:pt-28">
          <p className="text-sm text-muted">
            {profile.role} · {profile.focus}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            {profile.name}
          </h1>
          <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-muted">
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
            {profile.links.map((link) => (
              <TextLink key={link.href} href={link.href}>
                {link.label}
              </TextLink>
            ))}
          </div>
        </section>

        <Section id="experience" title="Experience">
          <ol className="space-y-10">
            {experience.map((job) => (
              <li key={`${job.company}-${job.period}`}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <h3 className="font-medium">
                    {job.role}
                    <span className="text-muted"> · {job.company}</span>
                  </h3>
                  <p className="shrink-0 font-mono text-xs text-muted">
                    {job.period}
                  </p>
                </div>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted marker:text-border">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-4">
                  <TagList items={job.stack} />
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="projects" title="Projects">
          <ul className="space-y-10">
            {projects.map((project) => (
              <li key={project.name}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-medium">{project.name}</h3>
                  {project.link && (
                    <TextLink
                      href={project.link.href}
                      className="shrink-0 text-sm"
                    >
                      {project.link.label}
                    </TextLink>
                  )}
                </div>
                <p className="mt-1 text-sm">{project.summary}</p>
                <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm leading-relaxed text-muted marker:text-border">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="mt-4">
                  <TagList items={project.stack} />
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="stack" title="Tech Stack">
          <dl className="space-y-4">
            {skills.map(({ group, items }) => (
              <div
                key={group}
                className="grid gap-2 sm:grid-cols-[6.5rem_1fr] sm:gap-4"
              >
                <dt className="pt-0.5 text-sm">{group}</dt>
                <dd>
                  <TagList items={items} />
                </dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
            <h3 className="font-medium">{education.school}</h3>
            <p className="shrink-0 font-mono text-xs text-muted">
              {education.period}
            </p>
          </div>
          <p className="mt-1 text-sm">{education.degree}</p>
          <p className="mt-1 text-sm text-muted">GPA {education.gpa}</p>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            <span className="text-foreground">Coursework: </span>
            {education.courses.join(", ")}.
          </p>
        </Section>

        <Section id="certifications" title="Certifications">
          <ul className="space-y-3">
            {certifications.map((cert) => (
              <li
                key={cert.name}
                className="flex flex-col justify-between gap-1 text-sm sm:flex-row sm:items-baseline sm:gap-4"
              >
                <span>
                  {cert.name}
                  <span className="text-muted"> · {cert.issuer}</span>
                </span>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {cert.date}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-muted">
            <span className="text-foreground">Languages: </span>
            {spokenLanguages.join(", ")}
          </p>
        </Section>

        <Section id="contact" title="Contact">
          <p className="max-w-md leading-relaxed">
            Open to internships, freelance work and collaboration. The fastest
            way to reach me is by email.
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <TextLink href={`mailto:${profile.email}`}>{profile.email}</TextLink>
            {profile.links.map((link) => (
              <TextLink key={link.href} href={link.href}>
                {link.label}
              </TextLink>
            ))}
          </div>
        </Section>
      </main>

      <footer className="mx-auto max-w-3xl px-6">
        <p className="border-t border-border py-8 text-xs text-muted">
          {profile.name}
        </p>
      </footer>
    </>
  );
}
