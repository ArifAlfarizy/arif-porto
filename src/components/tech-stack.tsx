import { skills } from "@/data/profile";
import { SectionHeading } from "./section-heading";
import { TechIcon } from "./tech-icon";
import { toneCycle, tones } from "./tones";

export function TechStack() {
  return (
    <section id="stack" aria-label="Stack" className="screen">
      <div className="wrap">
        <SectionHeading
          title="The tools I use."
          muted="Go and TypeScript come first."
        />

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {skills.map((group, i) => {
            const tone = tones[toneCycle[i % toneCycle.length]];
            return (
              <div key={group.group} className={`card p-6 ${tone.border}`}>
                <h3
                  className={`flex items-center justify-between text-[13px] font-medium ${tone.text}`}
                >
                  {group.group}
                  <span className="text-muted">
                    {String(group.items.length).padStart(2, "0")}
                  </span>
                </h3>
                <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="inline-flex size-5 shrink-0 items-center justify-center">
                        <TechIcon name={item} className="size-5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
