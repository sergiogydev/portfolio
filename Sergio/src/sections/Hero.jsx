import PiezaS from "../components/PiezaS";
import { experiences } from "../data/experience";
import { profile } from "../data/profile";

const current = experiences.find((e) => e.current);

export default function Hero() {
  return (
    <section id="top" className="caja portada" aria-labelledby="titular">
      <div className="grid content-center gap-7 lg:gap-9 lg:py-12">
        <h1 id="titular" className="t-xl">
          <span className="block">{profile.name}.</span>{" "}
          <span className="block suave">Backend con Java y Python.</span>
        </h1>
        <p className="t-s max-w-[32em]">
          Ingeniero informático en León. Trabajo como {current.role} en {current.company}, con aplicaciones
          corporativas en Java 8 y 17, y he llevado modelos de lenguaje a un servicio real del sector público.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href="#proyectos" className="boton">Ver proyectos</a>
          <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="boton boton-claro">
            Descargar CV<span className="sr-only"> (PDF, se abre en otra pestaña)</span>
          </a>
        </div>
      </div>
      <PiezaS />
    </section>
  );
}
