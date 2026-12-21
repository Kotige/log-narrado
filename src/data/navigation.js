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

// Páginas da folha "Mais" (celular), na ordem em que aparecem. A Estante
// entra aqui na fase 7. As redes (Instagram e GitHub) vêm de SOCIAL_LINKS.
export const MORE_LINKS = [
  { label: "Projetos", to: "/projetos" },
  { label: "Sobre o autor", to: "/autor" },
  { label: "Changelog", to: "/changelog" },
];

export const MORE_SOCIAL_IDS = ["instagram", "github"];
