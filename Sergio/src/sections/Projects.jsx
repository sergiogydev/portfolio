import Diagram from "../components/Diagram";
import Section from "../components/Section";
import { diagramById } from "../data/diagrams";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <Section id="proyectos" title="Proyectos">
      <p className="max-w-[40rem]">
        Dos proyectos personales que he construido de principio a fin: backend, frontend, base de datos y despliegue.
      </p>

      <div className="mt-14 space-y-20 lg:space-y-28">
        {projects.map((p) => (
          <article key={p.id} id={p.id} className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <h3 className="display text-[clamp(2rem,3.6vw,3rem)]">{p.title}</h3>
              <p className="mt-2 text-xl">{p.subtitle}</p>
              <p className="mt-1 label">
                {p.kind}, {p.period}
              </p>

              <p className="max-w-[40rem] mt-6">{p.description}</p>

              <ul className="max-w-[40rem] mt-6 space-y-4 list-disc pl-5 marker:text-mark">
                {p.highlights.map((h) => (
                  <li key={h} className="text-soft">{h}</li>
                ))}
              </ul>

              <p className="max-w-[40rem] mt-8">
                <span className="label">Tecnologías: </span>
                {p.stack.join(", ")}.
              </p>
            </div>

            <figure className="lg:col-span-5 max-w-[30rem] lg:max-w-none">
              <div className="p-4 border bg-surface border-line sm:p-6 lg:sticky lg:top-24">
                <Diagram diagram={diagramById[p.id]} />
              </div>
            </figure>
          </article>
        ))}
      </div>
    </Section>
  );
}
