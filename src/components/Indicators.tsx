// Etapas e valores da experiência (não são dados estatísticos da empresa).
const items = [
  { n: "01", t: "conversa para entender" },
  { n: "02", t: "soluções para escolher" },
  { n: "∞", t: "cuidado para acompanhar" },
  { n: "100%", t: "atenção aos detalhes" },
];

export default function Indicators() {
  return (
    <section className="indicators" aria-label="Como é a experiência com a BG">
      <div className="container">
        <ul className="indicators__list">
          {items.map((i) => (
            <li key={i.n} className="indicator">
              <span className="indicator__n">{i.n}</span>
              <span className="indicator__t">{i.t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
