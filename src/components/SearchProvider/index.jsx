import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { SearchContext } from "../../hooks/useSearch";
import { isTypingTarget } from "../../lib/keyboard";

// A janela de busca carrega todos os contos; vem num pedaço separado e só é
// baixada na primeira vez que alguém abre a busca, para não pesar na Home.
const SearchDialog = lazy(() => import("../SearchDialog"));

// Guarda se a busca está aberta e escuta os atalhos globais:
// - "/" abre a busca, menos quando o leitor está digitando num campo;
// - Ctrl+K (ou Cmd+K no Mac) abre de qualquer lugar.
export default function SearchProvider({ children }) {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  // Vira `true` na primeira abertura e não volta: daí em diante a janela fica
  // montada para poder animar a saída, e o código dela já foi baixado.
  const [requested, setRequested] = useState(false);

  // Fecha ao trocar de página. Ajustar o estado durante a renderização (em vez
  // de num efeito) evita um quadro com a busca ainda aberta na página nova.
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.defaultPrevented || event.repeat) return;

      const isSlash =
        event.key === "/" &&
        !event.ctrlKey &&
        !event.metaKey &&
        !event.altKey &&
        !isTypingTarget(event.target);
      const isCtrlK =
        (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";

      if (isSlash || isCtrlK) {
        // Sem isso, o "/" iria parar no campo recém-aberto e o Ctrl+K abriria
        // a barra de busca do navegador.
        event.preventDefault();
        setRequested(true);
        setOpen(true);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const value = useMemo(
    () => ({
      openSearch: () => {
        setRequested(true);
        setOpen(true);
      },
    }),
    [],
  );

  return (
    <SearchContext.Provider value={value}>
      {children}
      {requested && (
        <Suspense fallback={null}>
          <SearchDialog open={open} onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </SearchContext.Provider>
  );
}
