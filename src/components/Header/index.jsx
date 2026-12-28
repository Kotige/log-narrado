import { Link, useLocation } from "react-router-dom";
import { FiChevronLeft, FiSearch } from "react-icons/fi";
import useHideOnScroll from "../../hooks/useHideOnScroll";
import useSearch from "../../hooks/useSearch";
import { MAIN_NAV } from "../../data/navigation";
import { backLink, isActivePath } from "../../lib/navigation";

// Topo do site.
// - Celular: só o logo e a lupa; a navegação fica na barra de abas embaixo.
//   Nas páginas "de dentro" (post, lista filtrada, série, conto), o logo dá
//   lugar ao caminho de volta mais provável — "‹ Crônicas", "‹ Fabulário"
//   ou "‹ Série" (regra em lib/navigation.js); a aba Início continua a um
//   toque.
// - A partir de md:: menu em pílulas e botão "Buscar"; o atalho "/" aparece
//   no botão a partir de lg:.
// - No celular, o Header some ao rolar para baixo e volta ao rolar para cima,
//   para o texto ganhar a tela; a partir de md: fica sempre visível. Também
//   volta sempre que algo dentro dele recebe o foco (navegação por teclado).
export default function Header() {
  const { pathname, search } = useLocation();
  const { openSearch } = useSearch();
  const { hidden, scrolled } = useHideOnScroll();
  const back = backLink(pathname, search);

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-bg focus:px-4 focus:py-2 focus:font-mono focus:text-[12px] focus:uppercase focus:tracking-[0.06em] focus:text-moss-dark focus:shadow-sm"
      >
        Pular para o conteúdo
      </a>

      <header
        className={`sticky top-0 z-50 w-full border-b bg-bg/90 backdrop-blur-md transition-[transform,border-color] duration-250 ease-out focus-within:translate-y-0 md:translate-y-0 ${
          hidden ? "-translate-y-full" : ""
        } ${scrolled ? "border-sand-line" : "border-transparent"}`}
      >
        <div className="flex h-14 w-full items-center gap-2 px-5 md:h-16 md:px-8">
          {back && (
            <Link
              to={back.to}
              className="-ml-1.5 mr-auto flex h-11 items-center gap-1 text-[15px] font-medium text-ink no-underline md:hidden"
            >
              <FiChevronLeft size={22} aria-hidden="true" />
              {back.label}
            </Link>
          )}

          <Link
            to="/"
            className={`mr-auto h-11 items-center font-display text-[23px] leading-none text-moss-dark no-underline transition-colors duration-150 hover:text-moss md:text-[25px] ${
              back ? "hidden md:flex" : "flex"
            }`}
          >
            log narrado
          </Link>

          <nav aria-label="Principal" className="mr-3 hidden gap-0.5 md:flex">
            {MAIN_NAV.map(({ label, to }) => {
              const active = isActivePath(pathname, to);
              return (
                <Link
                  key={to}
                  to={to}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-3 py-1.5 text-[14.5px] font-medium no-underline transition-soft hover:bg-sand hover:text-ink ${
                    active ? "bg-sand text-ink" : "text-muted"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={openSearch}
            aria-label="Buscar"
            aria-keyshortcuts="/ Control+K"
            className="-mr-2.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink transition-soft active:bg-sand md:mr-0 md:h-9.5 md:w-auto md:gap-2.5 md:border md:border-sand-line md:pl-3.5 md:pr-3.5 md:text-sm lg:pr-2 md:text-muted md:hover:border-moss"
          >
            <FiSearch size={19} aria-hidden="true" />
            <span className="hidden md:inline" aria-hidden="true">
              Buscar
            </span>
            <kbd
              aria-hidden="true"
              className="hidden rounded-[5px] border border-sand-line bg-bg px-1.5 py-px font-mono text-[11px] text-muted lg:inline"
            >
              /
            </kbd>
          </button>
        </div>
      </header>
    </>
  );
}
