import Section from "../components/Section";
import { certifications, education, languages, profile } from "../data/profile";

export default function Education() {
  return (
    <Section id="sobre-mi" title="Sobre mí">
      <div className="grid gap-12 lg:grid-cols-[7fr_5fr] lg:gap-24">
        <div className="grid content-start gap-5">
          {profile.summary.map((p, i) => <p key={p} className={i ? "suave" : "t-s"}>{p}</p>)}
        </div>
        <dl className="datos">
          <div>
            <dt>Formación</dt>
            <dd>{education.title}<span>{education.org}, {education.year}</span></dd>
          </div>
          <div>
            <dt>Certificaciones</dt>
            {certifications.map((c) => <dd key={c.title}>{c.title}<span>{c.org}, {c.year}</span></dd>)}
          </div>
          <div>
            <dt>Idiomas</dt>
            {languages.map((l) => <dd key={l.name}>{l.name}<span>{l.level}</span></dd>)}
          </div>
        </dl>
      </div>
    </Section>
  );
}
