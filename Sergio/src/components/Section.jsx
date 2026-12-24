export default function Section({ id, title, children }) {
  return (
    <section id={id} className="caja seccion" aria-labelledby={`t-${id}`}>
      <h2 id={`t-${id}`} className="t-l">{title}</h2>
      {children}
    </section>
  );
}
