import { profile } from "../data/profile";

const links = [
  { href: "#proyectos", label: "Proyectos", always: true },
  { href: "#experiencia", label: "Experiencia", always: true },
  { href: "#stack", label: "Stack" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto", always: true },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-paper border-line">
      <div className="flex items-center justify-between max-w-[1280px] px-6 mx-auto h-14 lg:px-16">
        <a href="#top" className="text-base display whitespace-nowrap" style={{ fontStretch: "100%" }}>
          {profile.shortName}
        </a>
        <nav aria-label="Principal">
          <ul className="flex gap-5 sm:gap-8 label !text-ink">
            {links.map((l) => (
              <li key={l.href} className={l.always ? "" : "hidden sm:block"}>
                <a href={l.href} className="link">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
