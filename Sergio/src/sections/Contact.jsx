import Marca from "../components/Marca";
import { profile } from "../data/profile";

const links = [
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
  { label: "CV en PDF", href: profile.cvUrl },
];

export default function Contact() {
  return (
    <footer id="contacto" className="contacto">
      <div className="caja grid gap-6 justify-items-start">
        <h2 className="t-l">¿Hablamos?</h2>
        <p className="t-s max-w-[30em]">Si buscas a alguien para tu equipo de backend, escríbeme y te respondo.</p>
        <a href={`mailto:${profile.email}`} className="correo">{profile.email}</a>
        <ul className="flex flex-wrap gap-3 mt-4">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href} target="_blank" rel="noopener noreferrer" className="boton boton-oscuro">
                {l.label}<span className="sr-only"> (se abre en otra pestaña)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="caja">
        <div className="pie">
          <p className="flex items-center gap-2.5"><Marca size={24} />{profile.name}</p>
          <p>{profile.location}, {new Date().getFullYear()}</p>
          <p>
            Foto de la catedral, en la captura de Asturica:{" "}
            <a className="underline" href="https://commons.wikimedia.org/wiki/File:Le%C3%B3n_-_Catedral_de_Santa_Mar%C3%ADa_-_2025-08-20_-_642A7976.jpg">Rafa Esteve</a>,{" "}
            <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/deed.es">CC BY-SA 4.0</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
