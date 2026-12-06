import { skills } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { getTech, TechIcon } from "./tech-icon";

const allTech = skills.flatMap((group) => group.items);

function Marquee({ reverse = false }: { reverse?: boolean }) {
  // The list is rendered twice so the -50% translate loops seamlessly.
  const row = reverse ? [...allTech].reverse() : allTech;
  return (
    <div className="fade-x overflow-hidden" aria-hidden>
      <div
        className={`flex w-max animate-marquee gap-3 hover:[animation-play-state:paused] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {[...row, ...row].map((name, i) => (
          <span
            key={`${name}-${i}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-muted"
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
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="03"
          label="Tech stack"
          title="My toolbox"
          highlight="toolbox"
          description="Go and TypeScript for the serious stuff, PostgreSQL and Redis to remember things, and Next.js when someone asks for buttons."
        />
      </div>

      <div className="space-y-3">
        <Marquee />
        <Marquee reverse />
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-1 gap-4 px-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ group, items }, i) => (
          <Reveal key={group} delay={(i % 3) * 0.08}>
            <div className="gradient-border h-full rounded-3xl bg-card p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{group}</h3>
                <span className="font-mono text-xs text-muted">{String(items.length).padStart(2, "0")}</span>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-2">
                {items.map((name) => {
                  const color = getTech(name)?.color;
                  return (
                    <li
                      key={name}
                      style={color ? ({ "--brand": color } as React.CSSProperties) : undefined}
                      className="group flex items-center gap-2.5 rounded-xl border border-white/5 bg-white/[0.02] px-3 py-2.5 text-sm transition-colors hover:border-white/15 hover:bg-white/[0.06]"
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
