import { ArrowRight, HeartHandshake, Snowflake, SunMedium, type LucideIcon } from "lucide-react";
import SmartImage from "./SmartImage";
import { IMAGES, WA_TALK } from "../config";

const cards: { title: string; text: string; img: string; alt: string; Icon: LucideIcon }[] = [
  { title: "Energia solar", text: "Mais autonomia para sua casa ou empresa.", img: IMAGES.solarRoof, alt: "Telhado com painéis solares", Icon: SunMedium },
  { title: "Climatização", text: "Conforto térmico na medida certa.", img: IMAGES.interior, alt: "Sala climatizada e iluminada", Icon: Snowflake },
  { title: "Atendimento", text: "Cuidado em cada etapa do projeto.", img: IMAGES.install, alt: "Detalhe de instalação técnica", Icon: HeartHandshake },
];

export default function Approach() {
  return (
    <section className="section approach" id="abordagem">
      <div className="container approach__grid">
        <div className="approach__text">
          <p className="eyebrow">Nossa abordagem</p>
          <h2 className="h2">Mais simples para você. Mais eficiente para o mundo.</h2>
          <p className="lead">
            A tecnologia certa não precisa ser complicada. A BG combina orientação clara, execução cuidadosa e soluções
            que fazem sentido para cada espaço.
          </p>
          <div className="actions">
            <a className="btn btn--primary" href={WA_TALK} target="_blank" rel="noreferrer">
              Começar uma conversa <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#projetos">
              Ver como fazemos
            </a>
          </div>
        </div>
        <ul className="photo-cards">
          {cards.map(({ title, text, img, alt, Icon }, idx) => (
            <li key={title} className={`photo-card photo-card--${idx + 1}`}>
              <SmartImage className="photo-card__img" src={img} alt={alt} loading="lazy" />
              <div className="photo-card__body">
                <span className="icon-circle">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
