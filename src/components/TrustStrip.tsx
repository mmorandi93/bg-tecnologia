const phrases = ["Para casas", "Para empresas", "Para novos projetos", "Para uma rotina mais leve"];

export default function TrustStrip() {
  return (
    <section className="trust" aria-label="Para quem trabalhamos">
      <div className="container">
        <ul className="trust__list">
          {phrases.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
