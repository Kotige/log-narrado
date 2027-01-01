// Destinos da navegação do site, num lugar só, para o Header, a barra de abas,
// a folha "Mais" e o rodapé não divergirem. Os ícones são escolhidos em cada
// componente. Também pode ser lido no build: não importe componentes aqui.

// Menu principal (Header a partir de md:).
export const MAIN_NAV = [
  { label: "Início", to: "/" },
  { label: "Crônicas", to: "/posts" },
  { label: "Fabulário", to: "/fabulario" },
  { label: "Projetos", to: "/projetos" },
  { label: "Sobre", to: "/autor" },
];

// Páginas da folha "Mais" (celular), na ordem em que aparecem. As redes
// (Instagram e GitHub) vêm de SOCIAL_LINKS.
export const MORE_LINKS = [
  { label: "Estante", to: "/estante" },
  { label: "Projetos", to: "/projetos" },
  { label: "Sobre o autor", to: "/autor" },
  { label: "Changelog", to: "/changelog" },
];

export const MORE_SOCIAL_IDS = ["instagram", "github"];

// Colunas de links do rodapé.
export const FOOTER_COLUMNS = [
  {
    title: "Ler",
    links: [
      { label: "Crônicas", to: "/posts" },
      { label: "Fabulário", to: "/fabulario" },
      { label: "Estante", to: "/estante" },
    ],
  },
  {
    title: "O site",
    links: [
      { label: "Sobre", to: "/autor" },
      { label: "Projetos", to: "/projetos" },
      { label: "Changelog", to: "/changelog" },
    ],
  },
];

// Redes na coluna "Acompanhar" do rodapé, nesta ordem.
export const FOOTER_SOCIAL_IDS = ["instagram", "github", "linkedin"];
