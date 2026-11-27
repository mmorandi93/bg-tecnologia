import { ArrowDownRight, ArrowRight, HeartHandshake, Snowflake, SunMedium } from "lucide-react";
import SmartImage from "./SmartImage";
import { IMAGES, WA_QUOTE } from "../config";

export default function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="container hero__grid">
        <div className="hero__text">
          <p className="eyebrow">Energia solar &amp; climatização</p>
          <h1 className="hero__title">
            Energia que cuida do seu <em>espaço.</em>
          </h1>
          <p className="hero__lead">
            Projetamos soluções de energia solar e climatização para tornar sua rotina mais eficiente, confortável e
            preparada para o futuro.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary btn--lg" href={WA_QUOTE} target="_blank" rel="noreferrer">
              Solicitar orçamento <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn--ghost btn--lg" href="#solucoes">
              Conhecer soluções
            </a>
          </div>
          <div className="hero__trust">
            <span className="hero__trust-icon" aria-hidden="true">
              <HeartHandshake size={20} />
            </span>
            <p>
              Atendimento próximo
              <br />
              para decisões mais seguras.
            </p>
          </div>
        </div>

        <div className="hero__visual">
          <SmartImage className="hero__img hero__img--main" src={IMAGES.solar} alt="Painéis solares sob céu aberto" fetchPriority="high" />
          <SmartImage className="hero__img hero__img--top" src={IMAGES.home} alt="Fachada de casa moderna" />
          <SmartImage className="hero__img hero__img--bottom" src={IMAGES.interior} alt="Ambiente interno claro e confortável" />

          <div className="float-card float-card--solar">
            <span className="float-card__icon">
              <SunMedium size={18} aria-hidden="true" />
            </span>
            <div>
              <strong>Energia solar</strong>
              <span>Economia inteligente</span>
            </div>
          </div>
          <div className="float-card float-card--climate">
            <span className="float-card__icon float-card__icon--lime">
              <Snowflake size={18} aria-hidden="true" />
            </span>
            <div>
              <strong>Climatização</strong>
              <span>Conforto sob medida</span>
            </div>
          </div>
          <a className="hero__see" href="#solucoes">
            <span>Ver soluções</span>
            <ArrowDownRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
