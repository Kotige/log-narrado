# Log Narrado

Blog pessoal sobre ciência, tecnologia e experiências pessoais, com crônicas,
posts e os contos do **Fabulário**.

Feito com React 19, Vite, Tailwind CSS 4 e React Router. Os textos são escritos
em Markdown, em `src/content/`, e ficam só no computador do autor (veja
abaixo). As regras visuais estão em
[`docs/design-system.md`](docs/design-system.md).

## Rodando localmente

Requer Node.js 20.19 ou mais recente.

```bash
npm install
npm run dev       # servidor de desenvolvimento em http://localhost:5173
```

| Script                 | O que faz                                              |
| ---------------------- | ------------------------------------------------------ |
| `npm run dev`          | Servidor de desenvolvimento (mostra também rascunhos)  |
| `npm run build`        | Build de produção em `dist/`                           |
| `npm run preview`      | Serve o build localmente                               |
| `npm run lint`         | ESLint                                                 |
| `npm run format`       | Formata o código com Prettier                          |
| `npm test`             | Testes (Vitest)                                        |
| `npm run check`        | Lint, formatação, testes e build — o mesmo que o CI    |
| `npm run deploy`       | Publica na Vercel a partir do seu computador           |
| `npm run capas`        | Converte as capas de `divulgacao/capas-originais/` em WebP para `public/capas/` (precisa do `cwebp`) |
| `npm run series`       | Organiza os contos de série em pastas (roda sozinho antes do `dev` e do `build`) |

## Publicando um texto

Copie o `_modelo.md` da pasta da coleção com outro nome. O nome do arquivo
vira o endereço da página (`sobre-simetria.md` → `/posts/sobre-simetria`).
Arquivos que começam com `_` nunca aparecem no site.

> **Os textos não vão para o GitHub.** O `.gitignore` ignora todos os `.md` de
> `src/content/`, exceto os modelos. Eles existem só no seu computador, então
> mantenha um backup próprio (pasta sincronizada, disco externo etc.). Um
> clone novo do repositório tem apenas os modelos, e o site aparece vazio.

### Posts — `src/content/posts/`

```markdown
---
title: Sobre simetria e dentes de leite
date: 2026-09-23
category: crônicas
tags: [física, simetria, memória]
excerpt: Se nem o Universo é simétrico, por que eu precisaria ser?
draft: true
---

Texto do post em Markdown…
```

| Campo      | Obrigatório | Descrição                                                         |
| ---------- | ----------- | ----------------------------------------------------------------- |
| `title`    | sim         | Título do post                                                    |
| `date`     | sim         | Data de publicação, no formato `AAAA-MM-DD`                       |
| `category` | sim         | Categoria, em minúsculas (`crônicas`, `ciência`…)                 |
| `tags`     | não         | Lista em uma linha: `[tag1, tag2]`                                |
| `excerpt`  | sim         | Resumo curto — aparece nas listagens e nas prévias de link        |
| `instagram`| não         | Link da publicação sobre o texto no Instagram, **entre aspas**; vira o botão "Comentar no Instagram" no fim do post. Sem ele, o bloco leva ao perfil do blog |
| `draft`    | não         | `true` esconde o texto do site publicado (continua visível no dev) |

### Contos do Fabulário — `src/content/fabulario/`

Mesmos campos `title`, `date`, `excerpt` e `draft`, mais:

| Campo            | Descrição                                                     |
| ---------------- | ------------------------------------------------------------- |
| `genre`          | `fantasia`, `terror` ou `ficcao-cientifica`                   |
| `cover`          | Capa em WebP gerada pelo `npm run capas` (ex.: `/capas/meu-conto.webp`) |
| `contentWarning` | Aviso de conteúdo exibido antes do texto                      |
| `series`, `part` | Nome da série e número da parte, se o conto fizer parte de uma. O `_modelo.md` explica como as séries viram pastas |

### Changelog — `src/content/changelog/`

Campos `title`, `date`, `description` e `type` (`novo`, `corrigido` ou
`alterado`). Como nos posts, `draft: true` deixa a entrada só no `npm run dev`.

### Estante — `src/content/estante/`

O que está passando pelas suas mãos, olhos e ouvidos: livros, estudos,
TV/cinema, jogos e álbuns/podcasts. Cada mês é um arquivo,
`src/content/estante/AAAA/MM.md` (ex.: `estante/2027/01.md`), e o mês vem do
caminho. A Estante é atualizada aos poucos: acrescente um item quando começar
algo e troque a etiqueta quando terminar. Para começar um mês, copie o
`_modelo.md`, que explica cada campo.

```md
---
intro:
resumo:
---

## O mundo assombrado pelos demônios
tipo: livros
etiqueta: em-andamento
data: 2027-01-05
detalhe: Carl Sagan

A nota, em texto simples. Pode ter mais de um parágrafo.
```

- `tipo` aceita `livros`, `estudos`, `tv-cinema`, `jogos` e
  `albuns-podcasts`. Um item com outro tipo ou sem título não aparece (e não
  quebra a página). Cada categoria pode ter vários itens no mês.
- `etiqueta` é opcional: `concluido`, `em-andamento` ou `abandonado`.
- `data` só ordena os itens (o mais novo primeiro) e não aparece na página.
- `disponivel` é opcional: onde encontrar o conteúdo, como link do Markdown
  (`disponivel: [Spotify](https://open.spotify.com/…)`) ou só o endereço. Na
  página vira "Disponível em Spotify ↗", que abre em nova aba; endereços que
  não começam com `http://` ou `https://` são ignorados.
- `intro` é opcional; sem ela, aparece a frase padrão da Estante.
- `resumo` está reservado para o resumo do fim do mês: deixe vazio por ora.
- A Home mostra o item mais recente de cada categoria no mês atual;
  [/estante](https://lognarrado.vercel.app/estante) mostra o mês separado por
  categoria e os anteriores recolhidos.
- O arquivo do mês vai inteiro para o JavaScript do site, inclusive os
  comentários `<!-- -->`: não escreva nada privado neles.

> O frontmatter aceita apenas pares `chave: valor` de uma linha, listas em
> uma linha (`[a, b]`) e `true`/`false`. Valores com `:` podem ficar entre aspas.

## Estrutura

```
src/
  components/   componentes (Header, abas, busca, cards, barra de leitura…)
  routes/       páginas
  hooks/        preferências e progresso de leitura, modo leitura, janelas,
                Header que some ao rolar, meta tags
  lib/          funções puras com testes: conteúdo, busca, filtros, Estante,
                temas de leitura, navegação
  data/         dados do site, do autor, dos projetos, da navegação e dos
                gêneros (também lidos no build)
  content/      posts, contos, changelog e Estante em Markdown (fora do Git)
build/
  staticPages.js     gera HTML por página, sitemap.xml e robots.txt
  contentSummary.js  resumos dos posts e contos sem o texto, para as listas
                     não baixarem os textos inteiros
  syncSeries.js      organiza os contos de série em pastas
  syncCovers.js      converte as capas em WebP (npm run capas)
  checkContent.js    impede publicar o site sem posts
docs/
  design-system.md   cores, tipografia, movimento e componentes
```

## Publicação

O site é publicado na [Vercel](https://vercel.com) **a partir do seu
computador**, porque os textos não estão no GitHub. O build roda localmente,
com os `.md`, e só o site pronto é enviado.

Na primeira vez, faça login e vincule a pasta ao projeto da Vercel:

```bash
npx vercel@65.5.0 login
npx vercel@65.5.0 link
```

Depois, para publicar:

```bash
npm run deploy
```

O script confere se há posts em `src/content/posts/` (para não publicar um site
vazio), gera o build de produção e envia para a Vercel. O deploy automático a
cada push está desligado no `vercel.json` (`git.deploymentEnabled: false`),
pelo mesmo motivo. O `vercel.json` também define as URLs limpas, os
cabeçalhos de segurança e o cache dos arquivos estáticos.

No build, cada página ganha seu próprio HTML com título, descrição e Open
Graph, para que buscadores e prévias de links mostrem as informações certas.
O endereço público do site fica em `SITE_URL`, em
[`src/data/site.js`](src/data/site.js). Ajuste se usar outro domínio.
