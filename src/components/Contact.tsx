import { useState, type FormEvent } from "react";
import { CheckCircle2, MapPin, MessageCircle, Send } from "lucide-react";
import { MAPS_LINK, WA_QUOTE, WHATSAPP_DISPLAY, whatsappLink } from "../config";

const interests = ["Energia solar", "Climatização", "As duas soluções"];

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("nome") ?? "").trim();
    const interest = String(data.get("interesse") ?? "").trim();
    const message = String(data.get("mensagem") ?? "").trim();
    const parts = [`Olá! Sou ${name}.`, `Tenho interesse em ${interest.toLowerCase()}.`];
    if (message) parts.push(message);
    window.open(whatsappLink(parts.join(" ")), "_blank", "noreferrer");
    setSent(true);
  };

  return (
    <section className="section contact" id="contato">
      <div className="container contact__grid">
        <div className="contact__text">
          <p className="eyebrow eyebrow--lime">Contato</p>
          <h2 className="h2">Seu próximo projeto começa com uma boa pergunta.</h2>
          <p className="lead">
            Conte um pouco sobre o que você procura. A BG retorna com uma orientação inicial, sem complicação.
          </p>
          <ul className="contact__links">
            <li>
              <a href={WA_QUOTE} target="_blank" rel="noreferrer">
                <span className="icon-circle icon-circle--lime">
                  <MessageCircle size={18} aria-hidden="true" />
                </span>
                <span>
                  <small>WhatsApp</small>
                  {WHATSAPP_DISPLAY}
                </span>
              </a>
            </li>
            <li>
              <a href={MAPS_LINK} target="_blank" rel="noreferrer">
                <span className="icon-circle icon-circle--lime">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <span>
                  <small>Localização</small>
                  Ver no Google Maps
                </span>
              </a>
            </li>
          </ul>
        </div>

        <form className="form" onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="nome">Nome</label>
            <input id="nome" name="nome" type="text" autoComplete="name" required placeholder="Como podemos te chamar?" />
          </div>
          <fieldset className="field">
            <legend>Tenho interesse em:</legend>
            <div className="chips">
              {interests.map((i, idx) => (
                <label key={i} className="chip">
                  <input type="radio" name="interesse" value={i} defaultChecked={idx === 0} />
                  <span>{i}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="field">
            <label htmlFor="mensagem">Mensagem</label>
            <textarea id="mensagem" name="mensagem" rows={4} placeholder="Conte um pouco sobre o seu espaço ou projeto." />
          </div>
          <button className="btn btn--lime btn--lg btn--block" type="submit">
            Enviar pelo WhatsApp <Send size={18} aria-hidden="true" />
          </button>
          <p className={`form__status${sent ? " is-visible" : ""}`} role="status" aria-live="polite">
            {sent && (
              <>
                <CheckCircle2 size={18} aria-hidden="true" /> Mensagem preparada no WhatsApp.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}
