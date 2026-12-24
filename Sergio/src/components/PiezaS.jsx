import { useEffect, useRef, useState } from "react";
import Marca from "./Marca";

/** La S en volumen. Se carga después del texto; si no hay WebGL, queda el monograma plano. */
export default function PiezaS() {
  const caja = useRef(null);
  const [plana, setPlana] = useState(false);

  useEffect(() => {
    const lienzo = document.createElement("canvas");
    caja.current.append(lienzo);
    const quieta = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let cerrar;
    let vivo = true;
    import("./escenaS")
      .then(({ crearEscena }) => { if (vivo) cerrar = crearEscena(lienzo, quieta); })
      .catch(() => { if (vivo) setPlana(true); });
    return () => { vivo = false; cerrar?.(); lienzo.remove(); };
  }, []);

  return (
    <div ref={caja} className="pieza" aria-hidden="true">
      {plana && <Marca size={240} />}
    </div>
  );
}
