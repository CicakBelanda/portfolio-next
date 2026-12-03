import PageTransition from "@/components/animations/PageTransition";
import About from "@/components/sections/About";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Publications from "@/components/sections/Publications";
import Skills from "@/components/sections/Skills";

// Homepage: sections are added in order in their own phases.
// PageTransition animates navigations to and from this page (Phase 11).
export default function HomePage() {
  return (
    <PageTransition>
      <main id="main-content" className="flex flex-1 flex-col">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Education />
        <Publications />
        <Certifications />
        <Contact />
      </main>
    </PageTransition>
  );
}
