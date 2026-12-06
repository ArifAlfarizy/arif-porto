"use client";

import { ArrowDown, ArrowUpRight, Briefcase, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import portrait from "@/assets/theme/profile.jpg";
import { education, profile } from "@/data/profile";
import { TechIcon } from "./tech-icon";

const ease = [0.22, 1, 0.36, 1] as const;

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
};

const shipping = ["Go", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Next.js"];

/** Small floating glass card placed around the portrait. */
function FloatingChip({
  className,
  delay,
  children,
}: {
  className: string;
  delay: number;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay, ease }}
      className={`absolute z-20 hidden sm:block ${className}`}
    >
      <div
        className="animate-float rounded-2xl border border-white/10 bg-ink/75 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl"
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </div>
    </motion.div>
  );
}

function Portrait() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 2 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ duration: 1, delay: 0.2, ease }}
      className="relative mx-auto w-full max-w-[22rem]"
    >
      {/* Soft glow behind the frame */}
      <div aria-hidden className="spin-frame absolute -inset-4 rounded-[2.5rem] opacity-40 blur-2xl" />

      {/* Rotating gradient ring */}
      <div className="spin-frame relative rounded-[2rem] p-[2px]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-2px)] bg-card">
          <Image
            src={portrait}
            alt={`Portrait of ${profile.name}`}
            placeholder="blur"
            priority
            sizes="(min-width: 1024px) 352px, 80vw"
            className="h-full w-full object-cover object-top"
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
        </div>
      </div>

      <FloatingChip className="-top-4 -left-10" delay={0.7}>
        <div className="flex items-center gap-3">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-electric/15 text-electric">
            <GraduationCap className="size-4" />
          </span>
          <div>
            <p className="text-lg leading-none font-bold">
              <span className="text-gradient">{education.gpa}</span>
              <span className="text-xs font-normal text-muted"> / 4.00</span>
            </p>
            <p className="mt-1 text-[0.7rem] text-muted">GPA · Informatics</p>
          </div>
        </div>
      </FloatingChip>

      <FloatingChip className="top-1/3 -right-12" delay={0.85}>
        <div className="flex items-center gap-3">
          <span className="inline-flex size-9 items-center justify-center rounded-xl bg-pop/15 text-pop">
            <Briefcase className="size-4" />
          </span>
          <div>
            <p className="text-sm font-semibold">Intern @ qbit</p>
            <p className="text-[0.7rem] text-muted">Full-stack, mostly backend</p>
          </div>
        </div>
      </FloatingChip>

      <FloatingChip className="-bottom-8 -left-14" delay={1}>
        <div className="font-mono text-[0.7rem] leading-relaxed">
          <p className="flex items-center gap-2 text-muted">
            <span className="rounded bg-electric/15 px-1.5 py-0.5 font-semibold text-electric">GET</span>
            /api/v1/me
            <span className="text-pop">200</span>
          </p>
          <p className="mt-1.5">
            <span className="text-electric">&quot;off_duty&quot;</span>:{" "}
            <span className="text-pop">&quot;basketball&quot;</span>
          </p>
        </div>
      </FloatingChip>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 sm:pt-44 sm:pb-32">
      {/* Background: faint grid + slow-moving blue and cantaloupe glows */}
      <div
        aria-hidden
        className="grid-lines absolute inset-0 -z-10 mask-[radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
      />
      <div
        aria-hidden
        className="animate-aurora absolute -top-40 -left-40 -z-10 h-[34rem] w-[34rem] rounded-full bg-electric/25 blur-[130px]"
      />
      <div
        aria-hidden
        className="animate-aurora absolute top-20 -right-40 -z-10 h-[30rem] w-[30rem] rounded-full bg-pop/20 blur-[130px] [animation-delay:-9s]"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-20 px-6 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-muted backdrop-blur"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-pop opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-pop" />
            </span>
            {profile.currently}
          </motion.p>

          <motion.p variants={item} className="mt-8 font-mono text-sm text-muted">
            Hi, I&apos;m
          </motion.p>
          <motion.h1
            variants={item}
            className="mt-2 text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl"
          >
            M. Arif <span className="text-gradient">{profile.shortName}</span>
          </motion.h1>
          <motion.p variants={item} className="mt-5 text-xl font-medium text-foreground/90 sm:text-2xl">
            {profile.tagline}
          </motion.p>
          <motion.p variants={item} className="mt-4 max-w-lg text-lg leading-relaxed text-muted">
            {profile.headline}
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="bg-gradient-brand group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink shadow-lg shadow-electric/20 transition-transform hover:-translate-y-0.5"
            >
              View projects
              <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/10"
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
                className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-foreground"
              >
                <SiGithub className="size-[1.15rem]" />
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/10 hover:text-foreground"
              >
                <FaLinkedinIn className="size-[1.15rem]" />
              </a>
            </div>
          </motion.div>

          <motion.div variants={item} className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="font-mono text-xs text-muted">Currently shipping with</span>
            <ul className="flex items-center gap-4 text-muted">
              {shipping.map((name) => (
                <li key={name} title={name} className="transition-colors hover:text-foreground">
                  <TechIcon name={name} className="size-5" />
                  <span className="sr-only">{name}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <Portrait />
      </div>
    </section>
  );
}
