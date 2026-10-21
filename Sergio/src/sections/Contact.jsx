import { profile } from "../data/profile";

const links = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: "CV en PDF", href: profile.cvUrl },
];

export default function Contact() {
  return (
    <section id="contacto" className="border-t border-line">
      <div className="max-w-[1280px] px-6 mx-auto py-16 lg:px-16 lg:py-24">
        <h2 className="display text-[clamp(2rem,4.2vw,3.5rem)]">Contacto</h2>
        <p className="max-w-[34rem] mt-6 text-xl">Si quieres hablar de un proyecto o de un puesto, escríbeme.</p>

        <a
          href={`mailto:${profile.email}`}
          className="link display mt-8 inline-block text-[clamp(1.35rem,4.4vw,3.25rem)] break-all"
          style={{ fontStretch: "105%" }}
        >
          {profile.email}
        </a>

        <ul className="flex flex-wrap mt-8 gap-x-8 gap-y-2 label !text-ink !text-base">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <p className="mt-16 label">
          {profile.location}. © {new Date().getFullYear()} {profile.name}
        </p>
      </div>
    </section>
  );
}
