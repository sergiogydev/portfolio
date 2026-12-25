/** La S del monograma: dos piezas iguales que encajan en diagonal, y un punto. */
export const PIEZA = [[3, 0], [21, 0], [21, 5], [8, 5], [8, 9.5], [13.2, 9.5], [10.8, 14.5], [3, 14.5]];
export const PUNTO = [[23.4, 19.4], [28, 19.4], [28, 24], [23.4, 24]];
export const girar = (puntos) => puntos.map(([x, y]) => [24 - x, 24 - y]);

export const trazo = (puntos) => `M${puntos.map((p) => p.join(" ")).join("L")}z`;

export default function Marca({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="2 -1.5 27 27" fill="var(--azul)" aria-hidden="true">
      <path d={trazo(PIEZA)} />
      <path d={trazo(girar(PIEZA))} />
      <path d={trazo(PUNTO)} fill="var(--sol)" />
    </svg>
  );
}
