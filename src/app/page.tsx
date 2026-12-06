import { Education } from "@/components/education";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { OffTheClock } from "@/components/off-the-clock";
import { Projects } from "@/components/projects";
import { TechStack } from "@/components/tech-stack";

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Experience />
        <Projects />
        <TechStack />
        <Education />
        <OffTheClock />
      </main>
      <Footer />
    </>
  );
}
