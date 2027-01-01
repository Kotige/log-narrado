import { useDeferredValue, useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import Layout from "../components/Layout";
import CronicaCard from "../components/CronicaCard";
import TopicChips from "../components/TopicChips";
import useDocumentMeta from "../hooks/useDocumentMeta";
import useHideOnScroll from "../hooks/useHideOnScroll";
import {
  countTags,
  filterPosts,
  findTagLabel,
  groupPostsByYear,
} from "../lib/postFilters";
import { posts } from "../lib/postsSummary";

const TOPICS = countTags(posts);

// O endereço da lista com estes filtros. Sem filtro, só "/posts".
function listSearch({ tag, query }) {
  const params = new URLSearchParams();
  if (tag) params.set("tag", tag);
  if (query.trim()) params.set("q", query.trim());
  const search = params.toString();
  return search ? `/posts?${search}` : "/posts";
}

function countLabel(count) {
  return count === 1 ? "1 texto" : `${count} textos`;
}

// Lista de crônicas, com busca e filtro por tema guardados na URL
// (/posts?tag=física&q=luz), para o filtro poder ser compartilhado e o
// "voltar" do navegador funcionar.
// - O texto digitado atualiza `q` sem criar entradas no histórico (replace);
//   escolher um tema cria (é um link), e o texto digitado continua valendo.
// - A barra de filtros fica presa embaixo do Header. No celular, quando o
//   Header some ao rolar, ela sobe junto para o topo da tela.
// - A lista vem agrupada por ano, com o ano em letras grandes em `muted` (no
//   protótipo era `sand`, mas como título precisa ser legível), e os termos
//   digitados destacados.
export default function Posts() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tagParam = searchParams.get("tag") ?? "";
  const queryParam = searchParams.get("q") ?? "";
  const activeTag = tagParam ? findTagLabel(posts, tagParam) : "";

  // O campo tem estado próprio: a URL muda dentro de uma transição do React
  // Router e, se o campo lesse direto dela, letras digitadas rápido podiam se
  // perder. A URL só volta a mandar no campo quando muda por fora (voltar do
  // navegador, link com ?q=…), e não pelo que acabou de ser digitado.
  const [query, setQuery] = useState(queryParam);
  const lastWritten = useRef(queryParam);
  useEffect(() => {
    if (queryParam !== lastWritten.current.trim()) {
      lastWritten.current = queryParam;
      setQuery(queryParam);
    }
  }, [queryParam]);

  function handleQueryChange(value) {
    setQuery(value);
    lastWritten.current = value;
    setSearchParams(
      (params) => {
        if (value.trim()) params.set("q", value.trim());
        else params.delete("q");
        return params;
      },
      { replace: true },
    );
  }

  // A lista acompanha o campo sem travar a digitação.
  const deferredQuery = useDeferredValue(query);
  const results = filterPosts(posts, { tag: activeTag, query: deferredQuery });
  const filtering = Boolean(activeTag || deferredQuery.trim());

  const { hidden } = useHideOnScroll();

  useDocumentMeta({
    title: activeTag ? `#${activeTag} · Crônicas` : "Crônicas",
    description:
      "Todos os textos publicados no Log Narrado, do mais recente pro mais antigo.",
  });

  return (
    <Layout className="flex flex-col">
      <div className="mx-auto w-full max-w-280 px-5 pt-8 md:px-8 md:pt-14 lg:px-6">
        <h1 className="font-display text-[46px] leading-none text-ink md:text-[60px]">
          {activeTag ? `#${activeTag}` : "Crônicas"}
        </h1>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
          {activeTag
            ? "Textos com este tema."
            : "Ciência, memória e o que fica pelo caminho. Do mais recente para o mais antigo."}
        </p>
      </div>

      <div
        className={`sticky z-40 mt-6 border-b border-sand-line bg-bg transition-[top] duration-250 ease-out md:top-16 ${
          hidden ? "top-0" : "top-14"
        }`}
      >
        <div className="mx-auto w-full max-w-280 px-5 pb-2.5 pt-3 md:px-8 lg:px-6">
          <div className="relative">
            <FiSearch
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
            />
            <label htmlFor="filtro-cronicas" className="sr-only">
              Filtrar crônicas
            </label>
            <input
              id="filtro-cronicas"
              type="search"
              value={query}
              onChange={(event) => handleQueryChange(event.target.value)}
              placeholder="Filtrar por título, resumo ou tema"
              autoComplete="off"
              enterKeyHint="search"
              className="h-11.5 w-full rounded-xl border border-sand-line bg-bg pl-10.5 pr-11 text-base text-ink transition-soft placeholder:text-muted focus:border-moss focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => handleQueryChange("")}
                aria-label="Limpar busca"
                className="absolute right-0 top-0 flex h-11.5 w-11 items-center justify-center text-muted transition-soft hover:text-ink"
              >
                <FiX size={18} aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="mt-2.5 flex items-center gap-4">
            <TopicChips
              topics={TOPICS}
              activeTag={activeTag}
              showAll
              linkFor={(tag) => listSearch({ tag, query })}
              className="-mx-5 min-w-0 flex-1 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:px-0"
            />
            <p
              aria-hidden="true"
              className="hidden shrink-0 font-mono text-[11px] uppercase tracking-[0.06em] text-muted md:block"
            >
              {countLabel(results.length)}
            </p>
          </div>
          <p
            aria-hidden="true"
            className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-muted md:hidden"
          >
            {countLabel(results.length)}
          </p>
          {/* A contagem visível muda de lugar entre celular e md:; o aviso
              para o leitor de tela fica num ponto só. */}
          <p aria-live="polite" className="sr-only">
            {countLabel(results.length)}
          </p>
        </div>
      </div>

      <div className="mx-auto w-full max-w-280 px-5 pb-14 md:px-8 md:pb-18 lg:px-6">
        {results.length === 0 ? (
          filtering ? (
            <div className="py-12 text-center">
              <p className="font-display text-[28px] text-ink">
                Nada por aqui… ainda.
              </p>
              <p className="mt-1.5 text-[15px] text-muted">
                Tente outro termo ou{" "}
                <Link
                  to="/posts"
                  className="text-moss-dark underline underline-offset-3 hover:text-moss"
                >
                  limpe os filtros
                </Link>
                .
              </p>
            </div>
          ) : (
            <p className="pt-8 text-[15px] text-muted">
              Ainda não há crônicas publicadas.
            </p>
          )
        ) : (
          groupPostsByYear(results).map(({ year, posts: yearPosts }) => (
            <section key={year} aria-labelledby={`ano-${year}`}>
              <h2
                id={`ano-${year}`}
                className="pb-1.5 pt-6 font-display text-[44px] leading-none text-muted md:pt-9 md:text-[56px]"
              >
                {year}
              </h2>
              <div className="-mx-5 border-b border-sand-line md:mx-0 md:grid md:grid-cols-2 md:gap-7 md:border-b-0 lg:grid-cols-3">
                {yearPosts.map((post) => (
                  <CronicaCard
                    key={post.slug}
                    post={post}
                    highlight={deferredQuery}
                  />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </Layout>
  );
}
