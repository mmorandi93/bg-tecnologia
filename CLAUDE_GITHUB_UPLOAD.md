# Instruções para publicar este projeto no GitHub usando o Claude

Este arquivo acompanha o projeto da BG Tecnologia Solar & Climatização.

## Objetivo

Faça o upload deste projeto para um repositório GitHub escolhido pelo usuário e deixe o código pronto para execução local.

## Regras importantes

- Não inclua `node_modules`, `dist`, `.git`, logs ou arquivos temporários.
- Não altere o número oficial do WhatsApp: `+55 16 99338-1680`.
- Todos os CTAs de WhatsApp devem usar `https://wa.me/5516993381680`.
- Não invente endereço, avaliações, clientes ou dados comerciais.
- Não force-push.
- Não apague nem sobrescreva conteúdo existente no repositório sem confirmação explícita do usuário.
- Não peça ao usuário para enviar tokens, senhas ou chaves privadas no chat.

## Passos esperados

1. Extraia o ZIP em uma pasta de trabalho.
2. Leia `CLAUDE_PROMPT.md` para entender a direção visual e os requisitos do site.
3. Leia `package.json` e `README_LOCAL.txt`.
4. Verifique se o GitHub CLI ou a integração GitHub do Claude está autenticada.
5. Peça ao usuário o destino se ele ainda não tiver informado:
   - proprietário/organização do GitHub;
   - nome do repositório;
   - se o repositório é novo ou já contém arquivos.
6. Antes de publicar, mostre o destino completo, por exemplo:

```text
https://github.com/USUARIO/NOME-DO-REPOSITORIO
```

7. Se o repositório for novo e vazio:

```bash
git init
git branch -M main
git add .
git commit -m "Initial BG Tecnologia Solar website"
git remote add origin https://github.com/USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```

8. Se o repositório já tiver conteúdo:

```bash
git init
git branch -M main
git remote add origin https://github.com/USUARIO/NOME-DO-REPOSITORIO.git
git fetch origin
git add .
git commit -m "Update BG Tecnologia Solar website"
git pull --rebase origin main
git push -u origin main
```

Resolva conflitos preservando o conteúdo existente. Nunca use `git push --force`.

## Validação antes do push

Execute:

```bash
pnpm install
pnpm check
pnpm build:static
```

Depois confirme:

- o projeto compila;
- o WhatsApp aponta para `5516993381680`;
- o mapa usa o link oficial fornecido;
- o arquivo `CLAUDE_PROMPT.md` está presente;
- nenhum segredo foi incluído;
- o branch enviado é `main`.

Ao final, informe o endereço do repositório e o commit enviado.
