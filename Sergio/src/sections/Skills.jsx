import Section from "../components/Section";
import { stackGroups } from "../data/stack";

export default function Skills() {
  return (
    <Section id="stack" title="Tecnologías">
      <dl className="tecnologias">
        {stackGroups.map((g) => (
          <div key={g.title}>
            <dt className="font-semibold">{g.title}</dt>
            <dd className="mt-1.5">{g.items.map((i) => i.name).join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
