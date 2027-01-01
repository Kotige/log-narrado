import { createContext, useContext } from "react";

// Abre a busca de qualquer lugar (botão do Header, aba Buscar). O estado e os
// atalhos ficam no SearchProvider, que envolve as rotas em App.jsx.
export const SearchContext = createContext({ openSearch: () => {} });

export default function useSearch() {
  return useContext(SearchContext);
}
