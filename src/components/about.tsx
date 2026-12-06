"use client";

import { animate, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { certifications, education, profile, projects, skills } from "@/data/profile";
import { Reveal } from "./reveal";

function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: setValue });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {value.toFixed(decimals)}
    </span>
  );
}

const techCount = skills.reduce((n, group) => n + group.items.length, 0);

const stats = [
  { value: Number(education.gpa), decimals: 2, label: "GPA out of 4.00" },
  { value: projects.length, label: "Featured projects" },
  { value: techCount, label: "Technologies" },
  { value: certifications.length, label: "Certifications" },
];

const traits = ["Backend-first", "Full-stack when needed", "Clean APIs", "Part-time hooper"];

/** Bento grid: bio on the left, animated stats on the right. */
export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <Reveal className="col-span-2 lg:row-span-2">
          <article className="gradient-border relative h-full overflow-hidden rounded-3xl bg-card p-8 sm:p-10">
            <div
              aria-hidden
              className="absolute -top-24 -right-24 size-64 rounded-full bg-electric/15 blur-3xl"
            />
            <p className="font-mono text-xs text-muted">About me</p>
            <h2 className="text-gradient mt-3 text-5xl font-semibold tracking-tight sm:text-6xl">Hello</h2>
            <p className="mt-6 leading-relaxed text-muted">{profile.about}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {traits.map((trait) => (
                <li
                  key={trait}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-foreground/80"
                >
                  {trait}
                </li>
              ))}
            </ul>
          </article>
        </Reveal>

        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={0.06 * (i + 1)}>
            <div className="gradient-border group relative flex h-full flex-col-reverse justify-between gap-6 overflow-hidden rounded-3xl bg-card p-5 sm:p-7">
              <p className="text-sm text-muted">{stat.label}</p>
              <p className="text-gradient text-3xl font-semibold tracking-tight sm:text-5xl">
                <CountUp to={stat.value} decimals={stat.decimals} />
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
