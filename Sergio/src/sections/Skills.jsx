import Section from "../components/Section";
import { stackGroups } from "../data/stack";

export default function Skills() {
  return (
    <Section id="stack" title="Stack">
      <dl className="grid gap-x-12 gap-y-8 sm:grid-cols-2">
        {stackGroups.map((g) => (
          <div key={g.title} className="pt-4 border-t border-line">
            <dt className="display text-lg" style={{ fontStretch: "105%" }}>{g.title}</dt>
            <dd className="mt-2">{g.items.map((i) => i.name).join(", ")}.</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
