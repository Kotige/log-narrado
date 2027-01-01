# Design system — Log Narrado

Referência visual do site depois do redesign de 2026. Os valores abaixo são os
de `src/index.css` (`@theme`) e `src/lib/readingThemes.js`; se um deles mudar
no código, atualize aqui também.

Protótipo de referência: `docs/redesign/prototipo.html` (fica só na máquina do
autor).

## Princípios

- **Mobile first.** Classes sem prefixo descrevem o celular; `md:` (≥ 768 px)
  e `lg:` (≥ 1024 px) só onde algo muda.
- **Só tokens.** Nada de cores soltas fora do `@theme`. As exceções são a
  faixa escura do Fabulário (`.fabulario-band` e `FabularioCover`) e os temas
  de leitura (`readingThemes.js`).
- **Acessível por padrão.** Texto com contraste mínimo de 4,5:1 (3:1 em texto
  com 24 px ou mais), áreas de toque de pelo menos 44 px, campos de texto com
  16 px e tudo respeitando `prefers-reduced-motion`.

## Cores

Os nomes `moss` e `terracota` são históricos: vieram da primeira paleta (verde
musgo e terracota). Hoje são lavanda e sálvia, mas os nomes ficaram para não
mexer em todas as classes.

| Token | Valor | Cor | Uso |
|---|---|---|---|
| `bg` | `#f8f7fa` | branco lavanda | fundo do site |
| `ink` | `#26252b` | quase preto | texto principal, filetes fortes |
| `muted` | `#63616b` | cinza | texto secundário, datas, descrições |
| `moss` | `#58628a` | lavanda | links, rótulos, anel de foco |
| `moss-dark` | `#414a6c` | lavanda escura | botão cheio, logo, chip ativo, hover de links |
| `terracota` | `#6f8a6b` | sálvia | **só decoração**: filetes, bordas, barras (3,8:1, não serve para texto) |
| `terracota-dark` | `#5a7057` | sálvia escura | **texto em sálvia**: categorias, gêneros, `#temas` (5,1:1 no fundo) |
| `sand` | `#e5e3ec` | lavanda clara | fundos de blocos, chips, pílula ativa |
| `sand-line` | `#d4d1de` | lavanda clara média | filetes e bordas finas |

Regras rápidas:
- Texto em sálvia é sempre `terracota-dark`. `terracota` fica para o que não é
  texto.
- Faixas com `bg-sand/45` (ex.: "Se você gostou deste") ainda passam de 4,5:1
  com `terracota-dark` e `muted`; um fundo mais escuro que isso pede outra cor
  de texto.

### Temas de leitura

Posts e contos têm três temas: claro, sépia e escuro. O tema escolhido
redefine as variáveis dos tokens na página inteira (`readingTokenStyle`), então
o Header, as abas, o rodapé e os cards seguem o tema sem saber dele. A janela
de busca abre fora da página e fica sempre no tema claro.

| Token | Claro | Sépia | Escuro |
|---|---|---|---|
| `bg` | `#f8f7fa` | `#f4ecd8` | `#1c1b23` |
| `ink` | `#26252b` | `#5b4636` | `#e7e5ee` |
| `muted` | `#63616b` | `#715c4a` | `#a9a6b4` |
| `sand` | `#e5e3ec` | `#e9dfc6` | `#2a2933` |
| `sand-line` | `#d4d1de` | `#d9cbaa` | `#3b3946` |
| `moss` | `#58628a` | — | `#a3abd6` |
| `moss-dark` | `#414a6c` | — | `#c5cbec` |
| `terracota` | `#6f8a6b` | — | `#9fbd9a` |
| `terracota-dark` | `#5a7057` | `#566b53` | `#9fbd9a` |

"—" = usa o valor do tema claro. Além dos tokens, cada tema define as cores do
corpo do texto (`text`, `strong`, `link`, `accent`) e o fundo das folhas
citadas nos contos (`paper`).

### Faixa do Fabulário

Fundo em degradê do azul escuro (`#414a6c`) à ardósia (`#1c1b23`), com brilho
lavanda, toque de sálvia e textura de pontos (`.fabulario-band`). Texto em
`#f8f7fa` e `#e5e3ec`; o anel de foco fica claro nessa faixa.

## Tipografia

| Família | Token | Uso |
|---|---|---|
| Instrument Serif | `font-display` | títulos (`h1`–`h3`), logo, anos, títulos de cards |
| Manrope | `font-sans` | corpo do texto, botões, links de navegação |
| JetBrains Mono | `font-mono` | datas, categorias, temas, rótulos — em caixa alta com `tracking` |

Escala usada:

| Elemento | Celular | `md:` | `lg:` |
|---|---|---|---|
| Título do destaque (Home) | 44 px | 60 px | 72 px |
| Título de página (Crônicas, Fabulário, Estante) | 46 px | 60 px | — |
| Título da faixa do Fabulário | 44 px | 56 px | — |
| Título de seção (`SectionHeading`) | 28 px | 32 px | — |
| Ano na lista de crônicas | 44 px | 56 px | — |
| Título de card | 22–25 px | — | — |
| Corpo | 15–16 px (posts: 16 a 26 px, escolhido pelo leitor) | | |
| Rótulo mono | 10–12 px, `uppercase`, `tracking-[0.06em]` a `tracking-[0.14em]` | | |

Parágrafos de posts e contos são alinhados à esquerda, sem recuo e sem
hifenização forçada.

## Espaço e layout

- **Largura das páginas:** `max-w-280` (1120 px) com `px-5`, `md:px-8` e
  `lg:px-6`. O texto de leitura usa `max-w-3xl`.
- **Faixas de ponta a ponta** (Fabulário, "Se você gostou deste") ficam fora
  do limite de largura; o conteúdo delas volta ao `max-w-280`.
- **Barra de abas:** `--spacing-tab-bar` (64 px) mais
  `env(safe-area-inset-bottom)`. Elementos fixos no celular ficam acima dela.
- **Cantos:** pílula (`rounded-full`) em botões e chips; 12–14 px em capas e
  cards; `rounded-2xl` em blocos (Acompanhe, Instagram).

## Movimento

- `transition-soft`: transição única dos botões e links (cor, fundo, borda),
  300 ms com desaceleração no fim.
- Folhas e busca no celular: sobem em 260 ms (`animate-sheet-up`) e descem em
  220 ms (`animate-sheet-down`); o fundo escurecido entra e sai com
  `animate-fade-in` e `animate-fade-out`. A saída espera a animação terminar
  (`hooks/usePresence.js`).
- Header no celular: some ao rolar para baixo e volta ao rolar para cima
  (`hooks/useHideOnScroll.js`).
- Quem pede menos movimento não vê nenhuma animação: a regra global no
  `index.css` zera as durações, e rolagens feitas por script usam
  `behavior: "auto"`.

## Foco e interação

- **Anel de foco:** `:focus-visible` com contorno de 2 px em `moss` e 2 px de
  respiro, na camada base. Acompanha o tema de leitura. Um componente pode
  trocá-lo por outro sinal (ex.: o campo da busca muda a cor da borda).
- **Áreas de toque:** 44 px no celular (`min-h-11`, `h-11`); no desktop, no
  mínimo 24 px.
- **Ícones:** só `react-icons/fi`; exceção, `LuGamepad2`. Ícone sozinho em
  botão leva `aria-label`; ícone ao lado de texto leva `aria-hidden`.
- **Item atual:** `aria-current="page"` no menu, nas abas e na trilha;
  `aria-current="true"` no chip de tema ativo.

## Componentes

| Componente | Para quê |
|---|---|
| `ButtonLink` | Botão em pílula que é um link. Variantes `solid` (fundo `moss-dark`), `outline` (borda `sand-line`) e `none` (cores vindas de fora); tamanhos `lg` (50 px) e `md` (44 px). Com `href`, abre em nova aba e avisa o leitor de tela |
| `SectionHeading` | Título de seção da Home: número em mono ("01"), título em serifa e link opcional à direita, com sublinhado que nasce no centro |
| `Breadcrumbs` | Trilha "Início / … / atual", só a partir de `md:`. No celular, o Header mostra "‹ Crônicas", "‹ Fabulário" ou "‹ Série" (`backLink` em `lib/navigation.js`) |
| `TopicChips` | Chips de tema com contagem, que levam a `/posts?tag=…`. Chip ativo em `moss-dark` |
| `CronicaCard` | Card de crônica: data · minutos, título (o link cobre o card todo), resumo e `#temas` clicáveis. Lista no celular, grade em `md:` |
| `FabularioCover` | Capa 2:3 com faixa escura embaixo: o título em serifa clara e, abaixo dele, gênero, série ou parte e duração. As artes não trazem o título; ele vem sempre escrito |
| `FabularioCard` | `FabularioCover` mais a sinopse, para o índice e as séries |
| `FabularioMini` | Card horizontal "Novo no Fabulário" da Home |
| `FabularioBand` | Faixa escura de ponta a ponta na Home |
| `AuthorMini` | Foto, frase curta (`AUTHOR.shortBio`) e seta para `/autor` |
| `AuthorHero` | Abertura da página Sobre: nome grande, foto com bloco sálvia atrás e frase (`AUTHOR.tagline`), sobre o quadriculado `.grid-paper` |
| `AuthorBio` | A bio em coluna central: abertura em serifa com capitular, citação destacada, fecho em itálico e assinatura |
| `AuthorNow` / `AuthorStart` | "Neste momento" e "Por onde começar" na página Sobre; os itens são escolhidos em `lib/aboutPicks.js` |
| `ContactBand` | Faixa escura "Vamos conversar" na página Sobre, com o fundo `.fabulario-band` e as redes |
| `EstanteItem` / `EstanteList` | Item da Estante (ícone e nome da categoria, título, etiqueta, detalhe, nota) e a grade de itens. Em `/estante`, sem o cabeçalho da categoria |
| `EstanteTypeIcon` | Ícone da categoria num quadrado `sand`: `FiBookOpen` livros, `FiCode` estudos, `FiFilm` TV/cinema, `LuGamepad2` jogos, `FiHeadphones` álbuns/podcasts |
| `EstanteStatus` | Etiqueta de andamento, só texto e sem link: concluído (contorno sálvia, texto `terracota-dark`), em andamento (fundo `sand`, texto `moss-dark`), abandonado (contorno `sand-line`, texto `muted`) |
| `EstanteSection` | A Estante na Home: o item mais recente de cada categoria no mês atual (até 4 em `md:`) |
| `FollowBlock` | Bloco "Acompanhe" com o botão do Instagram |
| `InstagramComments` | Convite para comentar no Instagram, no fim das crônicas |
| `ReadingBar` | Barra de leitura de posts e contos: letra, tema, modo leitura, compartilhar e percentual |
| `ReadingProgressBar` | Filete de progresso no topo das páginas de leitura |
| `Toast` | Aviso curto acima da barra de leitura (`role="status"`) |
| `BottomTabBar` / `BottomSheet` | Abas fixas do celular e a folha "Mais" |
| `SearchDialog` | Busca em tela cheia no celular e em caixa central no desktop (`/` e `Ctrl+K`) |
| `PageSkeleton` | Esqueleto enquanto uma página carrega |
| `GenreBadge`, `ChangelogTypeBadge` | Selos coloridos de gênero e de tipo de mudança |
