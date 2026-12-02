import { About, Experience } from "@/components/AboutExperience";
import { Ambient, Cursor, Footer, Navbar, Providers, ScrollProgress } from "@/components/Chrome";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Automation, Education, Skills, WhyMe } from "@/components/Sections";

export default function Home() {
  return (
    <Providers>
      <Ambient />
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Automation />
        <Skills />
        <Education />
        <WhyMe />
        <Contact />
      </main>
      <Footer />
    </Providers>
  );
}
