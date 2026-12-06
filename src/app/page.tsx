import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { OffTheClock } from "@/components/off-the-clock";
import { Projects } from "@/components/projects";
import { TechStack } from "@/components/tech-stack";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Header name={profile.name} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <TechStack />
        <Education />
        <OffTheClock />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
