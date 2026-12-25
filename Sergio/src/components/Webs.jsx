import { useEffect, useRef } from "react";
import { webs } from "../data/webs";

/** Capturas de webs reales, en capas, que siguen al cursor por toda la portada. Cada una abre su web. */
export default function Webs() {
  const capas = useRef(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const zona = capas.current.closest("section");
    const poner = (x, y) => {
      capas.current?.style.setProperty("--mx", x.toFixed(3));
      capas.current?.style.setProperty("--my", y.toFixed(3));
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
    <div ref={capas} className="webs">
      {webs.map((w, i) => {
        const pie = <span className="nota"><b>{w.nombre}.</b> {w.texto}<span className="sr-only"> (se abre en otra pestaña)</span></span>;
        return (
          <a key={w.id} href={w.url} target="_blank" rel="noopener noreferrer" className={`web ${i ? "web-delante" : "web-detras"}`}>
            {!i && pie}
            <img
              src={`/capturas/${w.id}.webp`}
              srcSet={`/capturas/${w.id}-800.webp 800w, /capturas/${w.id}.webp 1440w`}
              sizes="(min-width: 64rem) 42vw, 85vw"
              width="1440"
              height="900"
              alt=""
            />
            {!!i && pie}
          </a>
        );
      })}
    </div>
  );
}
