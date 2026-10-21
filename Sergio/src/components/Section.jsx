export default function Section({ id, title, children }) {
  return (
    <section id={id} className="border-t border-line">
      <div className="max-w-[1280px] px-6 mx-auto py-16 lg:px-16 lg:py-24">
        <h2 className="display text-[clamp(2rem,4.2vw,3.5rem)]">{title}</h2>
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  );
}
