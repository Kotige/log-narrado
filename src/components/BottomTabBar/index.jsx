import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FiArrowUpRight,
  FiChevronRight,
  FiFeather,
  FiFileText,
  FiHome,
  FiMoreHorizontal,
  FiSearch,
} from "react-icons/fi";
import BottomSheet from "../BottomSheet";
import useSearch from "../../hooks/useSearch";
import { MORE_LINKS, MORE_SOCIAL_IDS } from "../../data/navigation";
import { SOCIAL_LINKS } from "../../data/site";
import { isActivePath } from "../../lib/navigation";

const TABS = [
  { label: "Início", to: "/", Icon: FiHome },
  { label: "Crônicas", to: "/posts", Icon: FiFileText },
  { label: "Fabulário", to: "/fabulario", Icon: FiFeather },
];

const SOCIAL_IN_SHEET = MORE_SOCIAL_IDS.map((id) =>
  SOCIAL_LINKS.find((link) => link.id === id),
).filter(Boolean);

const TAB_CLASS =
  "flex min-h-11 flex-col items-center justify-center gap-0.75 text-[10.5px] font-semibold";

// Ícone dentro da pílula que ganha fundo quando a aba está ativa.
function TabIcon({ Icon, active }) {
  return (
    <span
      className={`flex h-7.5 w-13 items-center justify-center rounded-full transition-colors duration-200 ${
        active ? "bg-sand" : ""
      }`}
    >
      <Icon size={21} aria-hidden="true" />
    </span>
  );
}

// Barra de abas fixa embaixo, só no celular (some a partir de md:, quando o
// menu vai para o Header). Fica no fim da página: o espaçador antes da barra
// reserva a altura dela, para o rodapé não ficar escondido atrás.
export default function BottomTabBar() {
  const { pathname } = useLocation();
  const { openSearch } = useSearch();
  const [moreOpen, setMoreOpen] = useState(false);

  // Fecha a folha ao trocar de página (mesmo padrão do SearchProvider).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMoreOpen(false);
  }

  const closeMore = () => setMoreOpen(false);
  const moreActive = MORE_LINKS.some((link) => isActivePath(pathname, link.to));

  return (
    <>
      <div
        aria-hidden="true"
        className="h-[calc(var(--spacing-tab-bar)+env(safe-area-inset-bottom))] shrink-0 md:hidden"
      />

      <nav
        aria-label="Principal"
        className="fixed inset-x-0 bottom-0 z-40 grid h-[calc(var(--spacing-tab-bar)+env(safe-area-inset-bottom))] grid-cols-5 border-t border-sand-line bg-bg/92 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
      >
        {TABS.map(({ label, to, Icon }) => {
          const active = isActivePath(pathname, to);
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "page" : undefined}
              className={`${TAB_CLASS} no-underline ${
                active ? "text-moss-dark" : "text-muted"
              }`}
            >
              <TabIcon Icon={Icon} active={active} />
              {label}
            </Link>
          );
        })}

        <button
          type="button"
          onClick={openSearch}
          className={`${TAB_CLASS} text-muted`}
        >
          <TabIcon Icon={FiSearch} active={false} />
          Buscar
        </button>

        <button
          type="button"
          onClick={() => setMoreOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={moreOpen}
          className={`${TAB_CLASS} ${
            moreActive || moreOpen ? "text-moss-dark" : "text-muted"
          }`}
        >
          <TabIcon Icon={FiMoreHorizontal} active={moreActive || moreOpen} />
          Mais
        </button>
      </nav>

      <BottomSheet open={moreOpen} onClose={closeMore} label="Mais">
        <nav aria-label="Mais" className="flex flex-col">
          {MORE_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              onClick={closeMore}
              aria-current={isActivePath(pathname, to) ? "page" : undefined}
              className="flex min-h-11 items-center justify-between border-t border-sand-line px-5.5 py-3.5 text-[17px] text-ink no-underline first:border-t-0 aria-[current=page]:text-moss-dark"
            >
              {label}
              <FiChevronRight
                size={18}
                className="text-muted"
                aria-hidden="true"
              />
            </Link>
          ))}
          {SOCIAL_IN_SHEET.map(({ id, label, href }) => (
            <a
              key={id}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-11 items-center justify-between border-t border-sand-line px-5.5 py-3.5 text-[17px] text-ink no-underline"
            >
              <span>
                {label}
                <span className="sr-only"> (abre em nova aba)</span>
              </span>
              <FiArrowUpRight
                size={18}
                className="text-muted"
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>
      </BottomSheet>
    </>
  );
}
