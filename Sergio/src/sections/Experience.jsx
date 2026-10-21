import Section from "../components/Section";
import { experiences } from "../data/experience";

export default function Experience() {
  return (
    <Section id="experiencia" title="Experiencia">
      <ol className="border-t border-line">
        {experiences.map((e) => (
          <li key={e.id} className="grid gap-4 py-8 border-b border-line lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-3 label">
              <p>{e.period}</p>
              <p>{e.location}</p>
            </div>
            <div className="lg:col-span-9">
              <h3 className="display text-[clamp(1.4rem,2.4vw,2rem)]" style={{ fontStretch: "105%" }}>
                {e.company}
              </h3>
              <p className="mt-1 text-soft">
                {e.role}
                {e.note && `, con ${e.note}`}
              </p>
              <ul className="max-w-[44rem] mt-4 space-y-3">
                {e.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              <p className="max-w-[44rem] mt-4 text-soft">{e.stack.join(", ")}.</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
