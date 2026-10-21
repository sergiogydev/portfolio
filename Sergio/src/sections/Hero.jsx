import { motion, useReducedMotion } from "framer-motion";
import Diagram from "../components/Diagram";
import { codecoachDiagram } from "../data/diagrams";
import { experiences } from "../data/experience";
import { profile } from "../data/profile";

const lines = profile.name.split(" ");
const current = experiences.find((e) => e.current);

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" className="max-w-[1280px] px-6 mx-auto pt-12 pb-16 lg:px-16 lg:pt-20 lg:pb-24">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 lg:items-center">
        <div className="lg:col-span-7">
          <h1 className="display text-[clamp(2.75rem,7.4vw,6.5rem)]" aria-label={profile.name}>
            {lines.map((word, i) => (
              <span key={word} aria-hidden className="block pb-[0.08em] overflow-hidden">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <p className="max-w-[34rem] mt-8 text-xl">
            Desarrollador backend en {profile.location.split(",")[0]}. Trabajo con Java y Spring Boot, y con Python
            y FastAPI. Hoy estoy como Java Backend Developer en {current.company}.
          </p>

          <ul className="flex flex-wrap mt-8 gap-x-8 gap-y-3 label !text-ink !text-base">
            <li>
              <a href="#proyectos" className="link">Ver proyectos</a>
            </li>
            <li>
              <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="link">
                Descargar CV
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="link">{profile.email}</a>
            </li>
          </ul>
        </div>

        <figure className="lg:col-span-5 max-w-[30rem] lg:max-w-none">
          <div className="p-4 border bg-surface border-line sm:p-6">
            <Diagram diagram={codecoachDiagram} delay={0.5} />
          </div>
          <figcaption className="mt-3 label">
            Arquitectura de CodeCoach, uno de mis proyectos. <a href="#codecoach" className="link !text-ink">Leer el caso</a>.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
