/** Dados oficiais da BG. Não altere sem confirmação do cliente. */
export const WHATSAPP_NUMBER = "5516993381680";
export const WHATSAPP_DISPLAY = "+55 16 99338-1680";

export const whatsappLink = (message?: string) =>
  message
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;

export const WA_TALK = whatsappLink(
  "Olá! Gostaria de falar com a BG Tecnologia Solar & Climatização.",
);
export const WA_QUOTE = whatsappLink(
  "Olá! Gostaria de solicitar um orçamento com a BG Tecnologia Solar & Climatização.",
);

export const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=BG%20Tecnologia%20Solar%20%26%20Climatiza%C3%A7%C3%A3o&query_place_id=ChIJt4Ovy2PVKwERJdmtKX1VfCk";

/** Versão incorporável (iframe) da mesma busca oficial. */
export const MAPS_EMBED =
  "https://www.google.com/maps?q=BG%20Tecnologia%20Solar%20%26%20Climatiza%C3%A7%C3%A3o&output=embed";

const unsplash = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

/** Troque por arquivos locais em /public/images se preferir. */
export const IMAGES = {
  solar: unsplash("photo-1509391366360-2e959784a276", 1400),
  solarRoof: unsplash("photo-1613665813446-82a78c468a1d", 900),
  home: unsplash("photo-1600566753190-17f0baa2a6c3", 900),
  interior: unsplash("photo-1600210492486-724fe5c67fb0", 900),
  nature: unsplash("photo-1500534623283-312aade485b7", 900),
  install: unsplash("photo-1621905251189-08b45d6a269e", 900),
  fields: unsplash("photo-1508514177221-188b1cf16e9d", 900),
};
