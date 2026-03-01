import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Process from "./components/Process"; // Import here
import Projects from "./components/Projects";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="space-y-12"> 
      <Hero />
      <Skills />
      <Process /> 
      <Projects />
      <Contact />
    </main>
  );
}
