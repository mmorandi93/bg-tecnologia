import { ArrowUpRight } from "lucide-react";
import SmartImage from "./SmartImage";
import { IMAGES, WA_TALK, whatsappLink } from "../config";

const initiatives = [
  {
    tag: "Energia solar",
    title: "Mais autonomia, mais futuro",
    text: "Produza energia limpa e reduza o impacto dos seus custos.",
    img: IMAGES.fields,
    alt: "Painéis fotovoltaicos em área aberta",
    msg: "Olá! Gostaria de conhecer as soluções de energia solar da BG Tecnologia Solar & Climatização.",
  },
  {
    tag: "Climatização",
    title: "Conforto que permanece",
    text: "Ambientes mais agradáveis com soluções bem dimensionadas.",
    img: IMAGES.home,
    alt: "Casa moderna com ambientes integrados",
    msg: "Olá! Gostaria de conhecer as soluções de climatização da BG Tecnologia Solar & Climatização.",
  },
  {
    tag: "Atendimento",
    title: "Cuidado em cada detalhe",
    text: "Orientação próxima do primeiro contato ao pós-venda.",
    img: IMAGES.nature,
    alt: "Paisagem natural com montanhas",
    msg: "Olá! Gostaria de saber mais sobre o atendimento da BG Tecnologia Solar & Climatização.",
  },
];

export default function Solutions() {
  return (
    <section className="section solutions" id="solucoes">
      <div className="container">
        <div className="section-head" id="projetos">
          <div>
            <p className="eyebrow">Nossas soluções</p>
            <h2 className="h2">Escolhas melhores. Resultados reais.</h2>
          </div>
          <p className="lead">
            Descubra como uma conversa bem feita pode transformar consumo, conforto e tranquilidade em um mesmo projeto.
          </p>
        </div>

        <div className="solutions__grid">
          {initiatives.map((c) => (
            <article key={c.tag} className="sol-card">
              <div className="sol-card__media">
                <SmartImage src={c.img} alt={c.alt} loading="lazy" />
                <span className="tag">{c.tag}</span>
              </div>
              <div className="sol-card__body">
                <h3>{c.title}</h3>
                <p>{c.text}</p>
                <a className="link-arrow" href={whatsappLink(c.msg)} target="_blank" rel="noreferrer" aria-label={`Conhecer: ${c.tag}`}>
                  Conhecer <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}

          <aside className="highlight">
            <p className="highlight__text">
              Seu espaço tem potencial.
              <br />
              <strong>Vamos descobrir juntos.</strong>
            </p>
            <a className="btn btn--dark" href={WA_TALK} target="_blank" rel="noreferrer">
              Conversar agora <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
