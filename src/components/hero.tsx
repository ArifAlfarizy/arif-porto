"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { animate, motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { certifications, education, profile, projects, skills } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const jsonContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.7 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

type JsonValue = string | boolean | string[];

const response: [string, JsonValue][] = [
  ["name", profile.name],
  ["role", profile.role],
  ["focus", ["backend", "rest-apis", "databases"]],
  ["stack", ["go", "typescript", "postgresql", "redis"]],
  ["currently", "intern @ qbit"],
  ["studying", "informatics @ upnvj"],
];

function JsonLine({ k, v, last }: { k: string; v: JsonValue; last: boolean }) {
  const value = Array.isArray(v) ? (
    <>
      [
      {v.map((s, i) => (
        <span key={s}>
          <span className="text-emerald-400">&quot;{s}&quot;</span>
          {i < v.length - 1 && ", "}
        </span>
      ))}
      ]
    </>
  ) : typeof v === "boolean" ? (
    <span className="text-orange-400">{String(v)}</span>
  ) : (
    <span className="text-emerald-400">&quot;{v}&quot;</span>
  );

  return (
    <motion.div variants={item} className="pl-4">
      <span className="text-sky-300">&quot;{k}&quot;</span>: {value}
      {!last && ","}
    </motion.div>
  );
}

function ApiCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: 1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 0.9, delay: 0.3, ease }}
      className="relative"
    >
      <div
        aria-hidden
        className="absolute -inset-px rounded-2xl bg-linear-to-b from-accent/40 to-transparent opacity-60 blur-xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-stone-800 bg-stone-950 font-mono text-[0.8rem] leading-relaxed text-stone-300 shadow-2xl">
        <div className="flex items-center gap-2 border-b border-stone-800 px-4 py-3">
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[0.7rem] font-semibold text-emerald-400">
            GET
          </span>
          <span className="text-stone-400">/api/v1/me</span>
          <span className="ml-auto flex items-center gap-1.5 text-[0.7rem] text-stone-500">
            <span className="size-1.5 rounded-full bg-emerald-400" />
            200 OK · 12ms
          </span>
        </div>
        <motion.div
          variants={jsonContainer}
          initial="hidden"
          animate="show"
          className="overflow-x-auto px-4 py-4 whitespace-nowrap"
        >
          <motion.div variants={item}>{"{"}</motion.div>
          {response.map(([k, v], i) => (
            <JsonLine key={k} k={k} v={v} last={i === response.length - 1} />
          ))}
          <motion.div variants={item}>
            {"}"}
            <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-stone-400" />
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function CountUp({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: setValue,
    });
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

export function Hero() {
  return (
    <section id="about" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div
        aria-hidden
        className="dot-grid absolute inset-0 -z-10 mask-[radial-gradient(ellipse_at_top,black_20%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="absolute top-0 left-1/2 -z-10 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl"
      />

      <div className="mx-auto grid max-w-5xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.15fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/80 px-3 py-1 text-xs text-muted backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            {profile.currently}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 text-4xl font-semibold tracking-tight sm:text-6xl"
          >
            Hi, I&apos;m {profile.shortName}.
            <span className="mt-2 block text-muted">{profile.role}.</span>
          </motion.h1>

          <motion.p variants={item} className="mt-6 max-w-lg text-lg text-foreground">
            {profile.headline}
          </motion.p>
          <motion.p variants={item} className="mt-3 max-w-lg leading-relaxed text-muted">
            {profile.about}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              View projects
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-foreground/30"
            >
              Get in touch
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-foreground"
              >
                <SiGithub className="size-[1.1rem]" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-subtle hover:text-foreground"
              >
                <FaLinkedinIn className="size-[1.1rem]" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <ApiCard />
      </div>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9, ease }}
        className="mx-auto mt-20 grid max-w-5xl grid-cols-2 gap-x-6 gap-y-8 px-6 sm:grid-cols-4"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="border-l-2 border-border pl-4">
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="mt-1 text-3xl font-semibold tracking-tight">
              <CountUp to={stat.value} decimals={stat.decimals} />
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}
