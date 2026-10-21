import { motion, useReducedMotion } from "framer-motion";

/*
 * Diagrama SVG de arquitectura. Los cuadros aparecen en orden y las líneas se
 * dibujan con pathLength, una sola vez al entrar en pantalla. Con
 * prefers-reduced-motion se pinta directamente el estado final.
 */
export default function Diagram({ diagram, delay = 0 }) {
  const reduce = useReducedMotion();
  const { id, title, desc, viewBox, groups, nodes, notes = [], edges } = diagram;
  const titleId = `${id}-title`;
  const descId = `${id}-desc`;

  const fade = (i) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true, amount: 0.3 },
          transition: { delay: delay + i * 0.07, duration: 0.45, ease: "easeOut" },
        };

  const draw = (i) =>
    reduce
      ? {}
      : {
          initial: { pathLength: 0 },
          whileInView: { pathLength: 1 },
          viewport: { once: true, amount: 0.3 },
          transition: { delay: delay + 0.35 + i * 0.15, duration: 0.6, ease: "easeInOut" },
        };

  return (
    <svg
      viewBox={viewBox}
      role="img"
      aria-labelledby={`${titleId} ${descId}`}
      className="block w-full h-auto text-ink"
    >
      <title id={titleId}>{title}</title>
      <desc id={descId}>{desc}</desc>

      {groups.map((g, i) => (
        <motion.g key={g.label} {...fade(i)}>
          <rect
            x={g.x}
            y={g.y}
            width={g.w}
            height={g.h}
            rx="2"
            fill="none"
            stroke="var(--soft)"
            strokeWidth="1.5"
            strokeDasharray="5 5"
          />
          <text x={g.x + 16} y={g.y + 28} className="label" fill="var(--ink)" style={{ fontSize: 18, fontWeight: 600 }}>
            {g.label}
          </text>
          {g.sub && (
            <text x={g.x + g.w - 16} y={g.y + 28} textAnchor="end" className="label" style={{ fontSize: 15, fill: "var(--soft)" }}>
              {g.sub}
            </text>
          )}
        </motion.g>
      ))}

      {edges.map((e, i) => (
        <g key={e.d}>
          <motion.path d={e.d} fill="none" stroke="var(--ink)" strokeWidth="1.5" {...draw(i)} />
          {e.label && (
            <motion.text x={e.lx} y={e.ly} className="label" fill="var(--mark)" style={{ fontSize: 15, fontWeight: 600 }} {...fade(8 + i)}>
              {e.label}
            </motion.text>
          )}
        </g>
      ))}

      {nodes.map((n, i) => {
        const cx = n.x + n.w / 2;
        const cy = n.y + n.h / 2;
        return (
          <motion.g key={n.label} {...fade(i + groups.length)}>
            <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.5" />
            <text
              x={cx}
              y={n.sub ? cy - 4 : cy}
              textAnchor="middle"
              dominantBaseline="central"
              className="display"
              fill="var(--ink)"
              style={{ fontSize: 18, fontStretch: "100%", fontWeight: 700, letterSpacing: "-0.01em" }}
            >
              {n.label}
            </text>
            {n.sub && (
              <text x={cx} y={cy + 17} textAnchor="middle" dominantBaseline="central" className="label" style={{ fontSize: 15, fill: "var(--soft)" }}>
                {n.sub}
              </text>
            )}
          </motion.g>
        );
      })}

      {notes.map((n) => (
        <motion.text key={n.text} {...fade(12)} className="label" style={{ fontSize: 14, fill: "var(--soft)" }}>
          <tspan x={n.x} y={n.y}>{n.text}</tspan>
          <tspan x={n.x} dy="18">{n.text2}</tspan>
        </motion.text>
      ))}
    </svg>
  );
}
