import { skills } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { getTech, TechIcon } from "./tech-icon";

const allTech = skills.flatMap((group) => group.items);

function Marquee() {
  // The list is rendered twice so the -50% translate loops seamlessly.
  const row = [...allTech, ...allTech];
  return (
    <div className="fade-x mb-12 overflow-hidden" aria-hidden>
      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {row.map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-muted"
          >
            <TechIcon name={name} className="size-4" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function TechStack() {
  return (
    <section id="stack" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          index="03"
          label="Tech stack"
          title="My toolbox"
          description="Go and TypeScript for the serious stuff, PostgreSQL and Redis to remember things, and Next.js when someone asks for buttons."
        />
      </div>

      <Marquee />

      <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ group, items }, i) => (
          <Reveal key={group} delay={(i % 3) * 0.08}>
            <div className="h-full rounded-2xl border border-border bg-card p-5">
              <h3 className="font-mono text-xs text-muted">{group}</h3>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {items.map((name) => {
                  const color = getTech(name)?.color;
                  return (
                    <li
                      key={name}
                      style={color ? ({ "--brand": color } as React.CSSProperties) : undefined}
                      className="group flex items-center gap-2.5 rounded-lg border border-transparent px-2 py-2 text-sm transition-colors hover:border-border hover:bg-subtle"
                    >
                      <span className="text-muted transition-colors group-hover:text-(--brand,var(--foreground))">
                        <TechIcon name={name} className="size-4" />
                      </span>
                      {name}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
