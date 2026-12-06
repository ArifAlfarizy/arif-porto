import Image from "next/image";
import { hobbies } from "@/data/profile";
import { SectionHeading } from "./section-heading";
import { tones } from "./tones";

const hobbyTones = [tones.mint, tones.pop];

export function OffTheClock() {
  return (
    <section id="hobbies" aria-label="Hobbies" className="screen">
      <div className="wrap">
        <SectionHeading
          title="Side projects and basketball."
          muted="That's most of my free time."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {hobbies.map((hobby, i) => (
            <article
              key={hobby.title}
              className={`card grid grid-cols-1 overflow-hidden sm:grid-cols-[280px_1fr] lg:grid-cols-[300px_1fr] ${hobbyTones[i].border}`}
            >
              <div className="relative aspect-square border-b border-line sm:border-r sm:border-b-0">
                <Image
                  src={hobby.image}
                  alt={hobby.alt}
                  fill
                  sizes="(min-width: 640px) 300px, 100vw"
                  unoptimized={hobby.image.src.endsWith(".gif")}
                  className="object-cover"
                />
              </div>
              <div className="p-6 sm:p-8 lg:pt-10">
                <h3 className="flex items-center gap-3 text-[20px] font-medium">
                  <span aria-hidden className={`size-2 rounded-full ${hobbyTones[i].bg}`} />
                  {hobby.title}
                </h3>
                <p className="mt-2 leading-relaxed text-fg/80">{hobby.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
