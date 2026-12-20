---
title: Título do conto
date: 2026-01-31
genre: fantasia
excerpt: Uma ou duas frases que apresentam o conto sem entregar o final.
cover:
contentWarning:
series:
part:
draft: true
---

Modelo de conto do Fabulário. Copie este arquivo com outro nome (o nome vira o
endereço: `meu-conto.md` → `/fabulario/meu-conto`; se o conto fizer parte de
uma série, `/fabulario/nome-da-serie/meu-conto`).

- `genre`: `fantasia`, `terror` ou `ficcao-cientifica`.
- `cover`: capa em WebP (ex.: `/capas/meu-conto.webp`). Pode ficar vazio. Salve a
  arte original em `divulgacao/capas-originais/meu-conto.png` e rode
  `npm run capas`: o comando gera `public/capas/meu-conto.webp`, com 600 px de
  largura.
- `contentWarning`: aviso exibido antes do texto. Pode ficar vazio.
- `series` e `part`: nome da série e número da parte, se houver (veja abaixo).

## Séries

Cada série é uma pasta dentro de `src/content/fabulario/`:

```
fabulario/
  conto-avulso.md                → /fabulario/conto-avulso
  nome-da-serie/
    index.md                     → /fabulario/nome-da-serie (página da série)
    primeiro-conto.md            → /fabulario/nome-da-serie/primeiro-conto
    segundo-conto.md             → /fabulario/nome-da-serie/segundo-conto
```

Você não precisa criar a pasta: basta preencher `series:` no conto. Antes do
`npm run dev` e do `npm run build` (ou sozinho, com `npm run series`), o
`build/syncSeries.js`:

- cria a pasta da série e o `index.md` dela, com o nome e o gênero do
  primeiro conto, se ainda não existirem;
- move o conto para a pasta da série;
- corrige a grafia de `series:` para o `title` do `index.md` (a diferença
  pode ser de maiúsculas, acentos ou pontuação). Um conto criado direto na
  pasta, sem `series:`, ganha o campo preenchido.

O `index.md` da série tem:

- `title`: grafia oficial da série.
- `excerpt`: resumo exibido no card do Fabulário e no topo da página da série.
- `genre`: `fantasia`, `terror` ou `ficcao-cientifica`.
- `cover`: capa da série no índice. Vazia, usa a capa do primeiro conto.
- `contentWarning`: aviso exibido na página da série. Pode ficar vazio.
- O texto abaixo do frontmatter (opcional) aparece na página da série, depois
  do `excerpt` — bom para uma sinopse mais longa.

No índice do Fabulário, a série aparece num card só; na página dela, os contos
ficam do primeiro publicado ao último.

Apague `draft: true` quando o conto estiver pronto para publicar.

## Uma seção

Texto do conto em Markdown.
