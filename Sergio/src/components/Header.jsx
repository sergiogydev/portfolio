import Marca from "./Marca";
import { profile } from "../data/profile";

const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia", ancho: true },
  { href: "#stack", label: "Tecnologías", ancho: true },
  { href: "#sobre-mi", label: "Sobre mí", ancho: true },
];

export default function Header() {
  return (
    <header className="cabecera">
      <div className="caja flex items-center justify-between h-16">
        <a href="#top" className="flex items-center gap-2.5 min-h-11 font-semibold whitespace-nowrap tracking-[-0.015em]">
          <Marca size={28} />
          {profile.shortName}
        </a>
        <nav aria-label="Principal">
          <ul className="flex items-center gap-4 sm:gap-8 text-[0.975rem]">
            {links.map((l) => (
              <li key={l.href} className={l.ancho ? "hidden md:block" : "hidden sm:block"}>
                <a href={l.href} className="enlace-nav">{l.label}</a>
              </li>
            ))}
            <li><a href="#contacto" className="boton boton-corto">Contacto</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
