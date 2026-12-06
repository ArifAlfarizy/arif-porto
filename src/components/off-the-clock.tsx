import Image from "next/image";
import { hobbies } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function OffTheClock() {
  return (
    <section id="hobbies" className="mx-auto max-w-5xl px-6 py-24">
      <SectionHeading
        index="05"
        label="Off the clock"
        title="When I'm not coding"
        description="Spoiler: I'm usually still coding. Otherwise, you'll find me on a basketball court."
      />

      <div className="space-y-16 sm:space-y-20">
        {hobbies.map((hobby, i) => {
          const flipped = i % 2 === 1;
          return (
            <Reveal key={hobby.title}>
              <article
                className={`grid grid-cols-1 items-center gap-10 sm:gap-14 ${
                  flipped ? "sm:grid-cols-[1fr_16rem]" : "sm:grid-cols-[16rem_1fr]"
                }`}
              >
                {/* Polaroid-style photo; tilts the other way on every row. */}
                <figure
                  className={`group mx-auto w-60 rounded-sm bg-white p-3 pb-4 shadow-xl ring-1 shadow-black/10 ring-black/5 transition-transform duration-500 hover:scale-[1.03] hover:rotate-0 sm:w-64 dark:shadow-black/50 ${
                    flipped ? "rotate-2 sm:order-2" : "-rotate-2"
                  }`}
                >
                  <div className="aspect-square overflow-hidden bg-stone-100">
                    <Image
                      src={hobby.image}
                      alt={hobby.alt}
                      sizes="256px"
                      loading="lazy"
                      unoptimized={hobby.image.src.endsWith(".gif")}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-3 text-center font-display text-xs text-stone-600">
                    {hobby.caption}
                  </figcaption>
                </figure>

                <div className={flipped ? "sm:order-1 sm:text-right" : undefined}>
                  <h3 className="font-display text-xl font-bold text-accent">{hobby.title}</h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-muted sm:inline-block">
                    {hobby.text}
                  </p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
