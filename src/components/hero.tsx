"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import portrait from "@/assets/theme/profile.jpg";
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub } from "react-icons/si";
import { profile } from "@/data/profile";

const ease = [0.22, 1, 0.36, 1] as const;

// The hero enters once on load; nothing else on the page animates on scroll.
const enter = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col pt-[calc(var(--nav)+40px)] pb-6 lg:h-svh lg:pt-[calc(var(--nav)+48px)] lg:pb-16"
    >
      {/* Lit ground: one soft rose light behind the portrait. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_55%_at_78%_35%,rgb(255_77_109/0.12),transparent_70%)]"
      />

      <div className="wrap flex flex-1 flex-col gap-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-6">
        <div className="lg:col-span-6 lg:flex lg:flex-col lg:self-stretch">
          <motion.h1
            id="hero-title"
            {...enter(0)}
            className="text-[38px] leading-[1.05] font-medium tracking-[-0.035em] sm:text-[56px] lg:text-[clamp(56px,4.4vw+8px,72px)]"
          >
            {profile.headline}
          </motion.h1>
          <motion.p
            {...enter(0.1)}
            className="measure mt-6 text-lg leading-relaxed text-fg/80 lg:text-xl"
          >
            {profile.lead}
          </motion.p>
          <motion.div
            {...enter(0.2)}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Email me
              <ArrowUpRight className="size-4" />
            </a>
            <a href="#projects" className="btn btn-secondary">
              See projects
              <ArrowDown className="size-4" />
            </a>
          </motion.div>

          <motion.dl
            {...enter(0.3)}
            className="mt-auto hidden grid-cols-2 gap-6 border-t border-line pt-6 lg:grid"
          >
            <div>
              <dt className="label">Main stack</dt>
              <dd className="mt-1">Go, TypeScript, PostgreSQL, Redis</dd>
            </div>
            <div>
              <dt className="label">Elsewhere</dt>
              <dd className="mt-1 flex gap-5">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex items-center gap-2"
                >
                  <SiGithub className="size-4" /> GitHub
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex items-center gap-2"
                >
                  <FaLinkedinIn className="size-4" /> LinkedIn
                </a>
              </dd>
            </div>
          </motion.dl>
        </div>

        <motion.div
          {...enter(0.15)}
          className="relative min-h-[260px] flex-1 lg:col-span-6 lg:col-start-7 lg:aspect-square lg:min-h-0 lg:flex-none"
        >
          {/* Animated gradient: a soft glow behind the frame and a 2px ring around it. */}
          <div
            aria-hidden
            className="gradient-spin absolute -inset-3 rounded-[28px] opacity-45 blur-2xl"
          />
          <div className="gradient-spin absolute inset-0 rounded-[var(--r-lg)] p-[2px]">
            <div className="relative h-full w-full overflow-hidden rounded-[calc(var(--r-lg)-2px)] bg-surface">
              <Image
                src={portrait}
                alt={`Portrait of ${profile.name}`}
                placeholder="blur"
                priority
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[50%_20%]"
              />
              <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-[var(--r-md)] border border-line bg-bg px-4 py-3">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-pop opacity-60 [animation-iteration-count:3]" />
                  <span className="relative inline-flex size-2 rounded-full bg-pop" />
                </span>
                <span className="text-sm font-medium">{profile.now}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
