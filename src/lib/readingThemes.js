// Cores das páginas de leitura, usadas em estilos inline. O tema claro espelha
// os tokens do index.css; o escuro tem versões mais claras das mesmas cores,
// porque as do tema claro somem no fundo escuro.
// `strong` é a cor do negrito, `link` a dos links e `accent` a do destaque
// (categoria, barra de progresso, bordas de citação). `paper` é o fundo dos
// trechos citados (as folhas lidas pelos personagens): um tom um pouco mais
// quente e escuro que o fundo, para destacar sem perder contraste.
// `tokens` são os valores dos tokens do site (`bg`, `ink`, `muted`…) neste
// tema: aplicados como variáveis CSS na página de leitura (readingTokenStyle),
// fazem o Header, as abas, o rodapé e os cards acompanharem o tema sem que
// esses componentes precisem saber dele.
export const READING_THEMES = {
  light: {
    label: "Claro",
    bg: "#f8f7fa",
    text: "#26252b",
    strong: "#414a6c",
    link: "#58628a",
    accent: "#6f8a6b",
    paper: "#efebe2",
    // O tema claro usa os tokens do index.css como estão.
    tokens: {},
  },
  sepia: {
    label: "Sépia",
    bg: "#f4ecd8",
    text: "#5b4636",
    strong: "#414a6c",
    link: "#58628a",
    accent: "#6f8a6b",
    paper: "#eadfc3",
    tokens: {
      bg: "#f4ecd8",
      ink: "#5b4636",
      muted: "#76614f",
      sand: "#e9dfc6",
      "sand-line": "#d9cbaa",
      "terracota-dark": "#566b53",
    },
  },
  dark: {
    label: "Escuro",
    bg: "#1c1b23",
    text: "#e7e5ee",
    strong: "#c5cbec",
    link: "#a3abd6",
    accent: "#9fbd9a",
    paper: "#29272f",
    tokens: {
      bg: "#1c1b23",
      ink: "#e7e5ee",
      muted: "#a9a6b4",
      sand: "#2a2933",
      "sand-line": "#3b3946",
      moss: "#a3abd6",
      "moss-dark": "#c5cbec",
      terracota: "#9fbd9a",
      "terracota-dark": "#9fbd9a",
    },
  },
};

export const FONT_SIZE = { min: 16, max: 26, step: 2, default: 18 };

// Ordem do botão de tema da barra de leitura: claro → sépia → escuro → claro.
const THEME_ORDER = Object.keys(READING_THEMES);

export function nextTheme(theme) {
  const index = THEME_ORDER.indexOf(theme);
  return THEME_ORDER[(index + 1) % THEME_ORDER.length];
}

// Variáveis CSS que redefinem os tokens do site para o tema de leitura. O
// Tailwind v4 gera cada classe (`bg-bg`, `text-ink`…) a partir de
// `var(--color-…)`, então basta redefinir as variáveis no contêiner.
export function readingTokenStyle(readingTheme) {
  return Object.fromEntries(
    Object.entries(readingTheme.tokens ?? {}).map(([name, value]) => [
      `--color-${name}`,
      value,
    ]),
  );
}
