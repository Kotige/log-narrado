# Log Narrado — instruções para o Claude Code

Blog pessoal de ciência, tecnologia, crônicas e contos (Fabulário). Publicado em https://lognarrado.vercel.app.

## Stack
- React 19 em **JavaScript** (sem TypeScript), Vite, React Router 7.
- Tailwind CSS v4: sem `tailwind.config.js`; tokens no `@theme` de `src/index.css`. Plugin `@tailwindcss/typography` para o corpo dos textos.
- Conteúdo em Markdown com frontmatter em `src/content/` (posts, fabulario, changelog), lido por `import.meta.glob` em `src/lib/`.
- Testes com Vitest (`*.test.js` ao lado do arquivo testado).
- Componentes em `src/components/<Nome>/index.jsx`; páginas em `src/routes/` (não `src/pages/`).

## Comandos
- `npm run dev` — servidor local.
- `npm run check` — lint + formatação + testes + build. **Precisa passar antes de cada commit.**
- `npm run format` — Prettier.

## Design
- Mobile first: classes sem prefixo descrevem o celular; `md:` (≥ 768 px) e `lg:` (≥ 1024 px) só onde algo muda.
- Use os tokens do `@theme`: `bg`, `ink`, `moss`, `moss-dark`, `terracota`, `terracota-dark`, `sand`, `sand-line`, `muted`. Não invente cores novas; cores fora dos tokens só onde o plano indica (faixa do Fabulário, tema escuro de leitura em `src/lib/readingThemes.js`).
- Os nomes `moss` e `terracota` são históricos: hoje são lavanda (`#58628a`) e sálvia (`#6f8a6b`). Texto em sálvia usa `terracota-dark`.
- Fontes: `font-display` (Instrument Serif) em títulos; `font-sans` (Manrope) no corpo; `font-mono` (JetBrains Mono) em datas, categorias, tags e rótulos, em caixa alta com `tracking`.
- Ícones: só `react-icons/fi`. Exceção: `LuGamepad2` de `react-icons/lu`. Ícone sozinho em botão sempre com `aria-label`; ícone ao lado de texto com `aria-hidden`.
- Áreas de toque com no mínimo 44 px; campos de texto com 16 px de fonte; respeitar `prefers-reduced-motion`.
- Referência visual do redesign: `docs/redesign/prototipo.html`. Plano: `docs/redesign/PLANO.md`.

## Conteúdo
- **Não edite os textos em `src/content/`** (posts, contos, changelog, Estante) sem eu pedir. Os modelos `_modelo.md` podem ser atualizados.
- Limites do parser de frontmatter (`src/lib/markdown.js`): sem strings de várias linhas, sem listas no estilo `- item`, sem objetos aninhados. Valores com dois-pontos ou colchetes vão entre aspas. Listas só no formato `tags: [a, b, c]`.
- Dados estruturados que não cabem no frontmatter ficam em `src/data/*.js`.
- Arquivos em `src/data/` também são lidos no build (`build/staticPages.js`): não importe componentes nem ícones neles.
- Toda página nova precisa entrar em `build/staticPages.js` (título, descrição e sitemap).

## Código
- Comentários em português, explicando o porquê, no mesmo tom dos que já existem.
- Lógica de dados em funções puras em `src/lib/`, com testes.
- Não adicione dependências sem me perguntar antes.
- Prefira mudanças pequenas e focadas; não reescreva arquivos inteiros quando um ajuste resolve.

## Git
- Commits em **inglês**, no padrão Conventional Commits: `tipo(escopo): descrição` no imperativo, minúscula, sem ponto final.
- Um commit por mudança lógica. Se a descrição precisar de vários "and", divida.
- Escopos usados no projeto: `header`, `nav`, `footer`, `hero`, `home`, `posts`, `post`, `reading`, `search`, `fabulario`, `contos`, `estante`, `content`, `router`, `icons`, `design-system`, `a11y`, `build`, `deploy`.
- Proponha a mensagem de commit e espere minha confirmação; não faça push.

## Forma de trabalhar
- Antes de editar, leia os arquivos envolvidos e me apresente um plano curto. Espere aprovação.
- Pergunte quando algo do plano estiver ambíguo, em vez de supor.
