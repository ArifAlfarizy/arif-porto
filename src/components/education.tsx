import { certifications, education, spokenLanguages } from "@/data/profile";
import { SectionHeading } from "./section-heading";

export function Education() {
  return (
    <section id="education" aria-label="Education" className="screen">
      <div className="wrap">
        <SectionHeading title="Informatics at UPN Veteran Jakarta." muted={`Graduating ${education.period.replace("Expected ", "")}.`} />

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <h3 className="text-[20px] leading-snug font-medium">{education.degree}</h3>
            <p className="mt-1 text-muted">
              {education.school} · {education.minor}
            </p>
            <p className="mt-8 flex items-baseline gap-2">
              <span className="text-[38px] leading-none font-medium tracking-tight text-mint">{education.gpa}</span>
              <span className="text-muted">GPA out of 4.00</span>
            </p>
            <h4 className="label mt-10">Courses that shaped how I build</h4>
            <ul className="mt-3 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
              {education.courses.map((course) => (
                <li key={course} className="border-b border-line py-2.5 text-fg/85">
                  {course}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="card relative overflow-hidden p-6 sm:p-10">
              <span aria-hidden className="bar-brand absolute inset-x-0 top-0 h-0.5" />
              <h3 className="text-[20px] font-medium">Certifications</h3>
              <ul className="mt-4">
                {certifications.map((cert) => (
                  <li key={cert.name} className="border-b border-line py-4 last:border-b-0">
                    <p className="leading-snug">{cert.name}</p>
                    <p className="mt-1 text-[13px] font-medium text-pop">
                      {cert.issuer}, {cert.date}
                    </p>
                  </li>
                ))}
              </ul>
              <h3 className="mt-8 text-[20px] font-medium">Spoken languages</h3>
              <p className="mt-2 text-fg/85">{spokenLanguages.join(" and ")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
