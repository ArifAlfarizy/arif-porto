import Image from "next/image";
import { hobbies } from "@/data/profile";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function OffTheClock() {
  return (
    <section id="hobbies" className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        index="05"
        label="Off the clock"
        title="When I'm not coding"
        highlight="not coding"
        description="Spoiler: I'm usually still coding. Otherwise, you'll find me on a basketball court."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {hobbies.map((hobby, i) => (
          <Reveal key={hobby.title} delay={i * 0.1}>
            <article className="gradient-border group relative h-full overflow-hidden rounded-3xl bg-card p-6 sm:p-8">
              <div
                aria-hidden
                className={`absolute -top-20 -right-20 size-60 rounded-full blur-3xl ${
                  i % 2 ? "bg-pop/15" : "bg-electric/15"
                }`}
              />
              <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center">
                {/* Polaroid-style photo that straightens on hover. */}
                <figure
                  className={`mx-auto w-48 shrink-0 rounded-sm bg-white p-2.5 pb-3 shadow-2xl shadow-black/60 transition-transform duration-500 group-hover:scale-[1.03] group-hover:rotate-0 ${
                    i % 2 ? "rotate-3" : "-rotate-3"
                  }`}
                >
                  <div className="aspect-square overflow-hidden bg-stone-200">
                    <Image
                      src={hobby.image}
                      alt={hobby.alt}
                      sizes="192px"
                      loading="lazy"
                      unoptimized={hobby.image.src.endsWith(".gif")}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-2.5 text-center font-mono text-[0.7rem] text-stone-600">
                    {hobby.caption}
                  </figcaption>
                </figure>

                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{hobby.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{hobby.text}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
