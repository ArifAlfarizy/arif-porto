import { ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyEmail } from "./copy-email";
import { GradientFlow } from "./gradient-flow";
import { Mark } from "./mark";
import { navItems } from "./nav-items";

/** The close and the footer are one screen: the ask on top, the directory below. */
export function Footer() {
  return (
    <footer id="contact" className="screen relative isolate flex flex-col overflow-hidden">
      <GradientFlow strength={0.35} className="top-[38%] left-1/2" />
      <div className="wrap flex flex-1 flex-col justify-between gap-24">
        <div>
          <span aria-hidden className="bar-brand mb-6 block h-1 w-12 rounded-full" />
          <h2 className="max-w-[16ch] text-[38px] leading-[1.05] font-medium tracking-[-0.035em] sm:text-[56px] lg:text-[72px]">
            Email me about a role or a project.
          </h2>
          <p className="measure mt-6 text-lg leading-relaxed text-fg/80 lg:text-xl">
            I&apos;m open to internships, freelance work and collaboration. A 1-on-1 on the court
            works too, once we&apos;re done talking APIs.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Email me
              <ArrowUpRight className="size-4" />
            </a>
            <CopyEmail email={profile.email} />
          </div>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-8 border-t border-line pt-10 lg:grid-cols-12 lg:gap-6">
            <div className="col-span-2 lg:col-span-6">
              <p className="flex items-center gap-3 text-[20px] font-medium tracking-tight">
                <Mark />
                {profile.name}
              </p>
            </div>
            <div className="lg:col-span-3 lg:col-start-7">
              <h3 className="text-[13px] font-medium text-pop">On this page</h3>
              <ul className="mt-3 space-y-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="link">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-3">
              <h3 className="text-[13px] font-medium text-mint">Elsewhere</h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-10 flex flex-col gap-1 text-[13px] text-muted sm:flex-row sm:justify-between">
            <span>© 2026 {profile.name}</span>
            <span>Product names and logos are trademarks of their owners.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
