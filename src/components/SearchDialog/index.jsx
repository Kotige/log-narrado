import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";
import useModal from "../../hooks/useModal";
import usePresence from "../../hooks/usePresence";
import TopicChips from "../TopicChips";
// Os resumos, sem os textos: a busca só procura em título, resumo, temas e
// gênero, então abrir a busca não baixa o texto de nenhum post ou conto.
import { contos, series } from "../../lib/fabularioSummary";
import { getAllTags, posts } from "../../lib/postsSummary";
import { tagPath } from "../../lib/postFilters";
import { buildSearchIndex, searchContent } from "../../lib/search";
import { estante } from "../../lib/estante";

const TOPICS = getAllTags();
const TOP_TOPICS = TOPICS.slice(0, 6);

// O índice é montado uma vez, quando este pedaço do código é baixado.
const INDEX = buildSearchIndex({
  posts,
  contos,
  series,
  estante,
  topics: TOPICS,
});

const optionId = (id) => `busca-${id.replace(/[^a-z0-9-]/gi, "-")}`;

function Kbd({ children }) {
  return (
    <kbd className="rounded-[5px] border border-sand-line bg-bg px-1.5 py-px font-mono text-[11px] text-muted">
      {children}
    </kbd>
  );
}

// Janela de busca. No celular ocupa a tela inteira (o teclado já toma metade
// dela): sobe de baixo ao abrir e desce ao fechar. A partir de `md:` vira uma
// caixa no alto da página, com o fundo escurecido, sem deslizar, e dá para
// navegar pelos resultados com ↑ ↓ e abrir com Enter.
// O usePresence mantém a janela na página enquanto ela desce; o conteúdo
// (SearchPanel) só existe nesse intervalo, então o campo volta vazio a cada
// abertura.
export default function SearchDialog({ open, onClose }) {
  const { mounted, closing, onAnimationEnd } = usePresence(open);
  if (!mounted) return null;
  return (
    <SearchPanel
      open={open}
      closing={closing}
      onClose={onClose}
      onAnimationEnd={onAnimationEnd}
    />
  );
}

function SearchPanel({ open, closing, onClose, onAnimationEnd }) {
  const navigate = useNavigate();
  const panelRef = useRef(null);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const groups = useMemo(() => searchContent(INDEX, query), [query]);
  const items = groups.flatMap((group) => group.items);
  const activeItem = items[Math.min(active, items.length - 1)];

  useModal({
    open,
    onClose,
    containerRef: panelRef,
    initialFocusRef: inputRef,
    onKeyDown(event) {
      if (items.length === 0) return;
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        setActive((current) => (current + step + items.length) % items.length);
      } else if (event.key === "Enter" && event.target === inputRef.current) {
        event.preventDefault();
        navigate(activeItem.to);
        onClose();
      }
    },
  });

  // Mantém o resultado escolhido com as setas à vista numa lista longa.
  useEffect(() => {
    if (!activeItem) return;
    listRef.current
      ?.querySelector(`#${optionId(activeItem.id)}`)
      ?.scrollIntoView({ block: "nearest" });
  }, [activeItem]);

  const trimmed = query.trim();

  return (
    // Enquanto desce, a janela fica `inert` (sem toques nem foco). No desktop
    // e para quem pede menos movimento, ela some na hora.
    <div
      inert={closing}
      className={`fixed inset-0 z-60 ${
        closing ? "motion-reduce:hidden md:hidden" : ""
      }`}
    >
      {/* Fundo escurecido: só aparece a partir de md:, quando a busca não
          ocupa a tela toda. Tocar nele fecha. */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 hidden bg-ink/45 md:block"
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Buscar"
        onAnimationEnd={onAnimationEnd}
        className={`absolute inset-0 flex flex-col bg-bg pt-[env(safe-area-inset-top)] md:inset-x-auto md:bottom-auto md:left-1/2 md:top-[12vh] md:max-h-[70vh] md:w-[min(620px,calc(100vw-32px))] md:-translate-x-1/2 md:animate-none md:rounded-2xl md:border md:border-sand-line md:pt-0 md:shadow-2xl ${
          closing ? "animate-sheet-down" : "motion-safe:animate-sheet-up"
        }`}
      >
        <div className="flex items-center gap-2 border-b border-sand-line py-2 pl-5 pr-3 transition-soft focus-within:border-moss md:p-3">
          <label className="flex h-11 flex-1 items-center gap-3 text-muted">
            <FiSearch size={18} aria-hidden="true" />
            <span className="sr-only">Buscar no site</span>
            <input
              ref={inputRef}
              type="search"
              role="combobox"
              aria-expanded={items.length > 0}
              aria-controls="busca-resultados"
              aria-autocomplete="list"
              aria-activedescendant={
                activeItem ? optionId(activeItem.id) : undefined
              }
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              placeholder="Crônicas, contos, temas…"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              className="h-full w-full bg-transparent text-base text-ink outline-none placeholder:text-muted"
            />
          </label>
          <button
            type="button"
            onClick={onClose}
            className="h-11 px-2 text-sm font-semibold text-moss-dark"
          >
            Fechar
          </button>
        </div>

        <div className="flex-1 overflow-y-auto pb-[env(safe-area-inset-bottom)] md:pb-1.5">
          {trimmed && items.length === 0 ? (
            <p className="px-5 py-8 text-sm text-muted">
              Nenhum resultado para “{trimmed}”.
            </p>
          ) : (
            <>
              {/* Sem termo, os temas mais usados aparecem como chips, antes dos
                textos recentes. Ficam fora da lista de opções (↑ ↓), mas
                são alcançáveis com Tab. */}
              {!trimmed && TOP_TOPICS.length > 0 && (
                <div onClick={onClose}>
                  <p
                    id="busca-temas"
                    className="px-5 pb-2 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted"
                  >
                    Temas mais usados
                  </p>
                  <TopicChips
                    topics={TOP_TOPICS}
                    linkFor={tagPath}
                    label="Temas mais usados"
                    className="flex-wrap px-5 md:px-3"
                  />
                </div>
              )}
              <div id="busca-resultados" role="listbox" ref={listRef}>
                {groups.map((group) => (
                  <div
                    key={group.id}
                    role="group"
                    aria-labelledby={`busca-grupo-${group.id}`}
                  >
                    <p
                      id={`busca-grupo-${group.id}`}
                      className="px-5 pb-1.5 pt-4 font-mono text-[11px] uppercase tracking-[0.08em] text-muted"
                    >
                      {group.label}
                    </p>
                    {group.items.map((item) => {
                      const isActive = item === activeItem;
                      return (
                        <Link
                          key={item.id}
                          id={optionId(item.id)}
                          to={item.to}
                          role="option"
                          aria-selected={isActive}
                          tabIndex={-1}
                          onClick={onClose}
                          onMouseMove={() => setActive(items.indexOf(item))}
                          className={`flex min-h-11 items-center justify-between gap-3 px-5 py-2.5 text-base text-ink no-underline active:bg-sand md:mx-2 md:rounded-[10px] md:px-3 md:text-[15.5px] ${
                            isActive ? "md:bg-sand" : ""
                          }`}
                        >
                          <span>{item.title}</span>
                          <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
                            {item.meta}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="hidden gap-4 border-t border-sand-line px-4 py-2.5 text-xs text-muted md:flex">
          <span>
            <Kbd>↑↓</Kbd> navegar
          </span>
          <span>
            <Kbd>Enter</Kbd> abrir
          </span>
          <span>
            <Kbd>Esc</Kbd> fechar
          </span>
        </div>

        <p className="sr-only" role="status">
          {trimmed
            ? `${items.length} ${items.length === 1 ? "resultado" : "resultados"}`
            : ""}
        </p>
      </div>
    </div>
  );
}
