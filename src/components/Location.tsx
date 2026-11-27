import { ArrowUpRight, MapPin } from "lucide-react";
import { MAPS_EMBED, MAPS_LINK } from "../config";

export default function Location() {
  return (
    <section className="section location" id="localizacao">
      <div className="container location__grid">
        <div className="location__text">
          <p className="eyebrow">Localização</p>
          <h2 className="h2">Chegue até a BG.</h2>
          <p className="lead">Consulte a localização e trace sua rota pelo Google Maps.</p>
          <a className="btn btn--primary" href={MAPS_LINK} target="_blank" rel="noreferrer">
            Abrir no Google Maps <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="map">
          {/* Fundo de fallback: se o iframe não carregar, o card e o link continuam visíveis. */}
          <div className="map__fallback" aria-hidden="true" />
          <iframe
            className="map__frame"
            src={MAPS_EMBED}
            title="Mapa com a localização da BG Tecnologia Solar & Climatização"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a className="map__card" href={MAPS_LINK} target="_blank" rel="noreferrer">
            <span className="icon-circle">
              <MapPin size={18} aria-hidden="true" />
            </span>
            <span>
              <strong>BG Tecnologia Solar</strong>
              <small>Ver localização e rotas</small>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
