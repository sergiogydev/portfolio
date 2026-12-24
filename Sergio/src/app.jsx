import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Education from "./sections/Education";
import Contact from "./sections/Contact";
import { projects } from "./data/projects";

/* Las URLs antiguas /sueldin y /codecoach ahora llevan al caso dentro de la página. */
function useLegacyProjectPath() {
  useEffect(() => {
    const id = window.location.pathname.replace(/^\/|\/$/g, "").toLowerCase();
    if (!projects.some((p) => p.id === id)) return;
    window.history.replaceState({}, "", `/#${id}`);
    document.getElementById(id)?.scrollIntoView();
  }, []);
}

export default function App() {
  useLegacyProjectPath();

  return (
    <div className="overflow-x-clip">
      <a href="#contenido" className="saltar">Saltar al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Contact />
    </div>
  );
}
