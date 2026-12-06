"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { profile } from "@/data/profile";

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
  ["off_duty", "playing basketball"],
];

function JsonLine({ k, v, last }: { k: string; v: JsonValue; last: boolean }) {
  const value = Array.isArray(v) ? (
    <>
      [
      {v.map((s, i) => (
        <span key={s}>
          <span className="text-pop">&quot;{s}&quot;</span>
          {i < v.length - 1 && ", "}
        </span>
      ))}
      ]
    </>
  ) : typeof v === "boolean" ? (
    <span className="text-electric">{String(v)}</span>
  ) : (
    <span className="text-pop">&quot;{v}&quot;</span>
  );

  return (
    <motion.div variants={item} className="pl-4">
      <span className="text-electric">&quot;{k}&quot;</span>: {value}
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
        className="absolute -inset-px rounded-2xl bg-linear-to-b from-electric/50 to-transparent opacity-60 blur-xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-stone-800 bg-stone-950 font-mono text-[0.8rem] leading-relaxed text-stone-300 shadow-2xl">
        <div className="flex items-center gap-2 border-b border-stone-800 px-4 py-3">
          <span className="rounded bg-electric/15 px-1.5 py-0.5 text-[0.7rem] font-semibold text-electric">
            GET
          </span>
          <span className="text-stone-400">/api/v1/me</span>
          <span className="ml-auto flex items-center gap-1.5 text-[0.7rem] text-stone-500">
            <span className="size-1.5 rounded-full bg-pop" />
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

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <div
        aria-hidden
        className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent)] opacity-60"
      >
        <div className="dot-grid absolute inset-0 [--foreground:#ffffff]" />
      </div>
      <div
        aria-hidden
        className="absolute -top-40 right-0 h-[28rem] w-[36rem] rounded-full bg-electric/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="absolute -bottom-40 -left-20 h-80 w-96 rounded-full bg-pop/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 pt-32 pb-24 sm:pt-40 sm:pb-28 lg:grid-cols-[1.1fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs text-white ring-1 ring-white/25 backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-pop opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-pop" />
            </span>
            {profile.currently}
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-3xl leading-[1.2] font-bold tracking-tight sm:text-5xl"
          >
            Hi, I&apos;m <span className="text-electric">{profile.shortName}</span>.
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-3 max-w-md font-display text-base font-semibold text-white/85 sm:text-xl"
          >
            {profile.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-md text-lg leading-relaxed text-white">
            {profile.headline}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-pop px-5 py-2.5 font-display text-xs font-bold tracking-wide text-ink uppercase transition-transform hover:-translate-y-0.5"
            >
              View projects
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-bold tracking-wide text-white uppercase ring-1 ring-white/60 transition-all hover:-translate-y-0.5 hover:bg-white/10"
            >
              Contact me
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex size-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                <SiGithub className="size-[1.1rem]" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-10 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/10 hover:text-white"
              >
                <FaLinkedinIn className="size-[1.1rem]" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <ApiCard />
      </div>
    </section>
  );
}
