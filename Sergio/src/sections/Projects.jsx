import Diagram from "../components/Diagram";
import { diagramById } from "../data/diagrams";
import { projects } from "../data/projects";

function Proyecto({ p, grande }) {
  return (
    <article id={p.id} aria-labelledby={`t-${p.id}`} className={`panel ${grande ? "panel-grande" : ""}`} style={{ "--fondo": p.fondo }}>
      <div className="grid content-start gap-5">
        <div className="grid gap-2">
          <h3 id={`t-${p.id}`} className={grande ? "t-l" : "t-m"}>{p.title}</h3>
          <p className="t-s">{p.subtitle}</p>
          <p className="nota">{p.kind}, {p.period}. {p.status}</p>
        </div>
        <p>{p.description}</p>
        <ul className="hechos">
          {p.highlights.map((h) => <li key={h}>{h}</li>)}
        </ul>
        <p className="nota">{p.stack.join(", ")}</p>
        {p.url && (
          <a href={p.url} target="_blank" rel="noopener noreferrer" className="boton justify-self-start">
            {p.enlace}<span className="sr-only"> (se abre en otra pestaña)</span>
          </a>
        )}
      </div>
      <figure className="lamina">
        <Diagram diagram={diagramById[p.id]} />
      </figure>
    </article>
  );
}

export default function Projects() {
  const [primero, ...otros] = projects;
  return (
    <section id="proyectos" className="seccion" aria-labelledby="t-proyectos">
      <div className="caja"><h2 id="t-proyectos" className="t-l">Proyectos</h2></div>
      <div className="paneles">
        <Proyecto p={primero} grande />
        <div className="grid gap-[inherit] lg:grid-cols-2">
          {otros.map((p) => <Proyecto key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
