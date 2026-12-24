import { Link, useLocation } from "react-router-dom";
import { FiChevronLeft, FiSearch } from "react-icons/fi";
import useHideOnScroll from "../../hooks/useHideOnScroll";
import useSearch from "../../hooks/useSearch";
import { MAIN_NAV } from "../../data/navigation";
import { isActivePath } from "../../lib/navigation";

// Topo do site.
// - Celular: só o logo e a lupa; a navegação fica na barra de abas embaixo.
//   Dentro de um post ou na lista filtrada por tema, o logo dá lugar a
//   "‹ Crônicas", o caminho de volta mais provável (a aba Início continua a
//   um toque).
// - A partir de md:: menu em pílulas e botão "Buscar"; o atalho "/" aparece
//   no botão a partir de lg:.
// - No celular, o Header some ao rolar para baixo e volta ao rolar para cima,
//   para o texto ganhar a tela; a partir de md: fica sempre visível. Também
//   volta sempre que algo dentro dele recebe o foco (navegação por teclado).
export default function Header() {
  const { pathname, search } = useLocation();
  const { openSearch } = useSearch();
  const { hidden, scrolled } = useHideOnScroll();
  const showBack =
    pathname.startsWith("/posts/") ||
    (pathname === "/posts" && new URLSearchParams(search).has("tag"));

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
          {showBack && (
            <Link
              to="/posts"
              className="-ml-1.5 mr-auto flex h-11 items-center gap-1 text-[15px] font-medium text-ink no-underline md:hidden"
            >
              <FiChevronLeft size={22} aria-hidden="true" />
              Crônicas
            </Link>
          )}

          <Link
            to="/"
            className={`mr-auto font-display text-[23px] leading-none text-moss-dark no-underline transition-colors duration-150 hover:text-moss md:text-[25px] ${
              showBack ? "hidden md:block" : ""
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
