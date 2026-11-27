# BG Tecnologia Solar & Climatização — site institucional

Landing page responsiva da BG Tecnologia Solar & Climatização, feita com React, TypeScript e Vite.
Todos os contatos abrem o WhatsApp oficial **+55 16 99338-1680** (`https://wa.me/5516993381680`).

## Como rodar

Requisitos: Node.js 20+ e pnpm (ou npm).

```bash
pnpm install
pnpm dev          # servidor local em http://localhost:5173
pnpm build        # checagem de tipos + build de produção em dist/
pnpm preview      # serve o build localmente
```

Com npm: `npm install`, `npm run dev`, `npm run build`.

## Publicação

O build é 100% estático (pasta `dist/`, caminhos relativos). Pode ser publicado em Vercel, Netlify,
GitHub Pages ou qualquer hospedagem de arquivos estáticos.

## Onde editar

- `src/config.ts`: número do WhatsApp, mensagens pré-preenchidas, link do Google Maps e imagens.
- `src/components/`: uma seção por arquivo (Header, Hero, Indicators, Approach, TrustStrip, Solutions, Contact, Location, Footer, WhatsAppFloat).
- `src/styles.css`: paleta, tipografia (Manrope) e layout responsivo.

As imagens vêm do Unsplash. Para usar fotos próprias, coloque os arquivos em `public/images/` e troque as URLs em `src/config.ts`.
Se alguma imagem não carregar, um fundo verde aparece no lugar.

## Observações

- O formulário de contato não tem backend: ele monta a mensagem e abre a conversa no WhatsApp.
- O mapa usa a busca oficial da BG no Google Maps. Se o iframe não carregar, o card e o link "Abrir no Google Maps" continuam visíveis.
- Os ícones de redes sociais no rodapé são decorativos até a BG informar os perfis oficiais.
- `CLAUDE_PROMPT.md` contém o briefing original do site.
