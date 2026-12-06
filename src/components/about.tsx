"use client";

import { animate, motion, useInView } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import photo from "@/assets/theme/arif.png";
import { certifications, education, profile, projects, skills } from "@/data/profile";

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

const ease = [0.22, 1, 0.36, 1] as const;

/** The "Hello" block from the original site: round photo, greeting, short bio. */
export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-5xl px-6 pt-24 pb-8 text-center sm:pt-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease }}
        className="group relative mx-auto size-40 sm:size-48"
      >
        <span
          aria-hidden
          className="absolute -inset-3 rounded-full border-2 border-dashed border-brand/40 transition-transform duration-[2s] ease-out group-hover:rotate-90"
        />
        <div className="relative size-full overflow-hidden rounded-full border-4 border-brand bg-white">
          <Image
            src={photo}
            alt={`Portrait of ${profile.name}`}
            placeholder="blur"
            sizes="192px"
            className="h-full w-full scale-110 object-cover object-top"
          />
        </div>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1, ease }}
        className="mt-10 font-display text-3xl font-bold text-accent"
      >
        Hello
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2, ease }}
        className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted"
      >
        {profile.about}
      </motion.p>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3, ease }}
        className="mx-auto mt-14 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse rounded-2xl border border-border bg-subtle px-4 py-5"
          >
            <dt className="mt-1 text-xs text-muted">{stat.label}</dt>
            <dd className="font-display text-2xl font-bold text-accent sm:text-3xl">
              <CountUp to={stat.value} decimals={stat.decimals} />
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
