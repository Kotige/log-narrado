import { useDeferredValue, useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch, FiX } from "react-icons/fi";
import Layout from "../components/Layout";
import PostCard from "../components/PostCard";
import TopicChips from "../components/TopicChips";
import useDocumentMeta from "../hooks/useDocumentMeta";
import useHideOnScroll from "../hooks/useHideOnScroll";
import { countTags, filterPosts, findTagLabel } from "../lib/postFilters";
import { posts } from "../lib/postsSummary";

const PAGE_SIZE = 6;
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

  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const visiblePosts = results.slice(0, visibleCount);
  const hasMore = visibleCount < results.length;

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

      <div className="mx-auto w-full max-w-280 px-5 pb-14 pt-8 md:px-8 md:pb-18 lg:px-6">
        {results.length === 0 ? (
          <p className="text-[15px] text-muted">
            {filtering
              ? "Nenhum texto encontrado com esses filtros."
              : "Ainda não há posts publicados."}
          </p>
        ) : (
          <div className="flex flex-col gap-12">
            <div className="grid w-full grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
              {visiblePosts.map((post) => (
                <PostCard key={post.slug} post={post} showExcerpt />
              ))}
            </div>

            {hasMore && (
              <button
                type="button"
                onClick={() => setVisibleCount((count) => count + PAGE_SIZE)}
                className="mx-auto border border-sand-line px-6 py-2.5 font-mono text-[12px] uppercase tracking-[0.06em] text-moss-dark transition-colors duration-150 hover:bg-sand"
              >
                Carregar mais
              </button>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
