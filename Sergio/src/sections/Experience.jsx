import Section from "../components/Section";
import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <Section id="experiencia" title="Experiencia">
      <ol className="grid gap-12 lg:gap-16">
        {experiences.map((e) => (
          <li key={e.id} className="puesto">
            <div className="grid content-start gap-1">
              <h3 className="t-m">{e.company}</h3>
              {e.note && <p className="suave">{e.note}</p>}
              <p className="mt-2 font-semibold">{e.role}</p>
              <p className="nota">{e.period}</p>
              <p className="nota">{e.location}</p>
            </div>
            <div className="grid content-start gap-5">
              <ul className="hechos">
                {e.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <p className="nota suave">{e.stack.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
