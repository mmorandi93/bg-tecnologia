import { Facebook, Instagram, Linkedin } from "lucide-react";
import Logo from "./Logo";
import { MAPS_LINK, WA_QUOTE, WA_TALK } from "../config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p>Tecnologia que transforma espaços em escolhas mais inteligentes.</p>
          {/* Ícones apenas decorativos: perfis oficiais ainda não informados. */}
          <ul className="footer__social" aria-hidden="true">
            <li><Instagram size={18} /></li>
            <li><Facebook size={18} /></li>
            <li><Linkedin size={18} /></li>
          </ul>
        </div>
        <nav className="footer__nav" aria-label="Links do rodapé">
          <ul>
            <li><a href="#solucoes">Soluções</a></li>
            <li><a href="#abordagem">Nossa abordagem</a></li>
            <li><a href="#projetos">Projetos</a></li>
          </ul>
          <ul>
            <li><a href={WA_TALK} target="_blank" rel="noreferrer">WhatsApp</a></li>
            <li><a href={MAPS_LINK} target="_blank" rel="noreferrer">Localização</a></li>
            <li><a href={WA_QUOTE} target="_blank" rel="noreferrer">Orçamento</a></li>
          </ul>
        </nav>
      </div>
      <div className="container footer__bottom">
        <p>© 2026 BG Tecnologia Solar &amp; Climatização</p>
      </div>
    </footer>
  );
}
