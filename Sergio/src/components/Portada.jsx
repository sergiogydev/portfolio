import { useEffect, useRef, useState } from "react";
import Marca, { PIEZA, PUNTO, girar, trazo } from "./Marca";

/** Cada pieza de la S lleva a una sección. El orden es el de escenaS.js: arriba, abajo y punto. */
const PIEZAS = [
  { puntos: PIEZA, color: "var(--azul)", nombre: "Proyectos", texto: "Lo que he construido", href: "#proyectos" },
  { puntos: girar(PIEZA), color: "var(--azul)", nombre: "Experiencia", texto: "Dónde he trabajado", href: "#experiencia" },
  { puntos: PUNTO, color: "var(--sol)", nombre: "Contacto", texto: "Escríbeme", href: "#contacto" },
];

/** Portada: la S en volumen junto a una ventana, el titular (children) y sus tres piezas. Sin WebGL queda el monograma plano. */
export default function Portada({ children }) {
  const caja = useRef(null);
  const hueco = useRef(null);
  const escena = useRef(null);
  const [activa, setActiva] = useState(null);
  const [plana, setPlana] = useState(false);

  useEffect(() => {
    const lienzo = document.createElement("canvas");
    lienzo.setAttribute("aria-hidden", "true");
    caja.current.prepend(lienzo);
    let vivo = true;
    import("./escenaS")
      .then(({ crearEscena }) => {
        if (!vivo) return;
        escena.current = crearEscena(lienzo, {
          quieta: matchMedia("(prefers-reduced-motion: reduce)").matches,
          hueco: hueco.current,
          alSenalar: setActiva,
          alPulsar: (i) => document.querySelector(PIEZAS[i].href)?.scrollIntoView(),
        });
      })
      .catch(() => { if (vivo) { lienzo.remove(); setPlana(true); } });
    return () => { vivo = false; escena.current?.cerrar(); escena.current = null; lienzo.remove(); };
  }, []);

  const senalar = (i) => { setActiva(i); escena.current?.senalar(i); };
  const conRaton = (i) => (e) => { if (e.pointerType === "mouse") senalar(i); };

  return (
    <section id="top" className="portada" aria-labelledby="titular">
      <div ref={caja} className="escena">
        <div ref={hueco} className="escena-s" aria-hidden="true">{plana && <Marca size="100%" />}</div>
        <div className="caja escena-dentro">
          <div className="escena-texto">{children}</div>
          <ul className="piezas">
            {PIEZAS.map((p, i) => (
              <li key={p.href}>
                <a
                  href={p.href}
                  className={activa === i ? "pieza activa" : "pieza"}
                  onPointerEnter={conRaton(i)}
                  onPointerLeave={conRaton(null)}
                  onFocus={() => senalar(i)}
                  onBlur={() => senalar(null)}
                >
                  <svg viewBox="2 -1.5 27 27" aria-hidden="true">
                    {PIEZAS.map((q) => <path key={q.href} d={trazo(q.puntos)} fill={q === p ? p.color : "var(--pieza-apagada)"} />)}
                  </svg>
                  <span><b>{p.nombre}</b><small>{p.texto}</small></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
