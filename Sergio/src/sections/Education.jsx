import Section from "../components/Section";
import { certifications, education, languages, profile } from "../data/profile";

export default function Education() {
  return (
    <Section id="sobre-mi" title="Sobre mí">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7 max-w-[40rem] space-y-5">
          {profile.summary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <div className="space-y-8 lg:col-span-5">
          <div>
            <h3 className="display text-lg" style={{ fontStretch: "105%" }}>Formación</h3>
            <p className="mt-2">{education.title}</p>
            <p className="label">{education.org}, {education.year}</p>
          </div>
          <div>
            <h3 className="display text-lg" style={{ fontStretch: "105%" }}>Certificaciones</h3>
            <ul className="mt-2 space-y-3">
              {certifications.map((c) => (
                <li key={c.title}>
                  {c.title}
                  <span className="block label">{c.org}, {c.year}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="display text-lg" style={{ fontStretch: "105%" }}>Idiomas</h3>
            <p className="mt-2">
              {languages.map((l) => `${l.name} (${l.level})`).join(", ")}.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
