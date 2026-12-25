import { useEffect, useRef, useState } from "react";
import { portada } from "../data/portada";

const destino = (url) => (url.startsWith("#") ? { href: url } : { href: url, target: "_blank", rel: "noopener noreferrer" });

/** Baraja de proyectos: sigue al cursor por toda la portada y el nombre elegido pasa delante. */
export default function Baraja() {
  const caja = useRef(null);
  const [activo, setActivo] = useState(0);
  const p = portada[activo];

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const zona = caja.current.closest("section");
    const poner = (x, y) => {
      caja.current?.style.setProperty("--mx", x.toFixed(3));
      caja.current?.style.setProperty("--my", y.toFixed(3));
    };
    const mover = (e) => {
      if (e.pointerType !== "mouse") return;
      const r = zona.getBoundingClientRect();
      poner(((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const salir = () => poner(0, 0);
    zona.addEventListener("pointermove", mover);
    zona.addEventListener("pointerleave", salir);
    return () => {
      zona.removeEventListener("pointermove", mover);
      zona.removeEventListener("pointerleave", salir);
    };
  }, []);

  return (
    <div ref={caja} className="baraja">
      {/* Las cartas repiten con el ratón lo que ya hacen los nombres y el enlace de abajo. */}
      <div className="cartas" aria-hidden="true">
        {portada.map((c, i) => {
          const puesto = (i - activo + portada.length) % portada.length;
          return (
            <a
              key={c.id}
              {...destino(c.url)}
              tabIndex={-1}
              className="carta"
              style={{ "--n": puesto }}
              onClick={(e) => { if (puesto) { e.preventDefault(); setActivo(i); } }}
            >
              {c.captura ? (
                <img
                  src={`/capturas/${c.id}.webp`}
                  srcSet={`/capturas/${c.id}-800.webp 800w, /capturas/${c.id}.webp 1440w`}
                  sizes="(min-width: 64rem) 45vw, 85vw"
                  width="1440"
                  height="900"
                  alt=""
                />
              ) : (
                <div className="carta-texto"><b>{c.nombre}</b><span>{c.texto}</span></div>
              )}
            </a>
          );
        })}
      </div>
      <div>
        <div className="nombres" role="group" aria-label="Proyectos de la portada">
          {portada.map((c, i) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={i === activo}
              onClick={() => setActivo(i)}
              onPointerEnter={(e) => { if (e.pointerType === "mouse") setActivo(i); }}
            >
              {c.nombre}
            </button>
          ))}
        </div>
        <p className="baraja-pie mt-3" aria-live="polite">
          {p.texto}{" "}
          <a {...destino(p.url)}>
            {p.enlace}<span className="sr-only"> de {p.nombre}{p.url.startsWith("#") ? "" : " (se abre en otra pestaña)"}</span>
          </a>
        </p>
      </div>
    </div>
  );
}
