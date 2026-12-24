import { useRef } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getPostBySlug } from "../lib/posts";
import { getAdjacentPosts, getRelatedPosts } from "../lib/postsSummary";
import { formatDate } from "../lib/date";
import { tagPath } from "../lib/postFilters";
import { readingTokenStyle } from "../lib/readingThemes";
import useReadingPreferences from "../hooks/useReadingPreferences";
import useFocusMode from "../hooks/useFocusMode";
import useReadingProgress from "../hooks/useReadingProgress";
import useDocumentMeta from "../hooks/useDocumentMeta";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomTabBar from "../components/BottomTabBar";
import ReadingProgressBar from "../components/ReadingProgressBar";
import ReadingBar from "../components/ReadingBar";
import TopicChips from "../components/TopicChips";
import CronicaCard from "../components/CronicaCard";
import SectionHeading from "../components/SectionHeading";
import InstagramComments from "../components/InstagramComments";
import NotFound from "./NotFound";

function formatEntryNumber(number) {
  return String(number).padStart(2, "0");
}

export default function Post() {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <NotFound
        title="Post não encontrado"
        message="Esse post não existe ou mudou de endereço."
        backTo="/posts"
        backLabel="← Ver todas as crônicas"
      />
    );
  }

  return <PostContent post={post} />;
}

function PostContent({ post }) {
  // O progresso e a barra de leitura seguem só o corpo do texto: os blocos do
  // fim (temas, anterior/próximo) não contam como leitura.
  const textRef = useRef(null);
  const [focusMode, setFocusMode] = useFocusMode();
  const { progress, barVisible } = useReadingProgress({
    progressRef: textRef,
    textRef,
  });
  const { fontSize, setFontSize, theme, setTheme, readingTheme } =
    useReadingPreferences();

  useDocumentMeta({
    title: post.title,
    description: post.excerpt || undefined,
    type: "article",
  });

  const { olderPost, newerPost } = getAdjacentPosts(post.slug);
  const related = getRelatedPosts(post);
  const entry = formatEntryNumber(post.entryNumber);

  return (
    <div
      className="flex min-h-dvh flex-col transition-colors duration-200"
      style={{
        backgroundColor: readingTheme.bg,
        color: readingTheme.text,
        // Header, abas, rodapé e cards seguem as cores do tema escolhido.
        ...readingTokenStyle(readingTheme),
      }}
    >
      <ReadingProgressBar
        progress={progress}
        accentColor={readingTheme.accent}
      />

      {!focusMode && <Header />}

      <main id="conteudo" className="flex-1">
        <article
          className="mx-auto max-w-3xl px-6 pb-12 pt-10 md:pb-16 md:pt-14"
          style={{ fontSize: `${fontSize}px` }}
        >
          {/* Trilha só a partir de md:; no celular o Header já mostra
              "‹ Crônicas". */}
          <nav aria-label="Trilha" className="hidden md:block">
            <ol className="flex gap-2 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
              <li>
                <Link
                  to="/"
                  className="no-underline transition-soft hover:text-moss"
                >
                  Início
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  to="/posts"
                  className="no-underline transition-soft hover:text-moss"
                >
                  Crônicas
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{entry}</li>
            </ol>
          </nav>

          <p className="font-mono text-[12px] uppercase tracking-[0.06em] text-terracota-dark md:mt-5">
            {post.category} · entrada {entry}
          </p>

          <h1
            className="mt-3 font-display leading-tight"
            style={{ fontSize: `${fontSize * 2.2}px` }}
          >
            {post.title}
          </h1>

          {post.excerpt && (
            <p
              className="font-display italic opacity-70 mt-4"
              style={{ fontSize: `${fontSize * 1.1}px` }}
            >
              {post.excerpt}
            </p>
          )}

          <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true"> · </span>~{post.readingTime} min de
            leitura
          </p>

          <hr
            className="my-9"
            style={{ borderColor: `${readingTheme.text}33` }}
          />

          <div
            ref={textRef}
            className="prose prose-neutral md:prose-lg max-w-none prose-headings:font-display prose-headings:font-normal prose-p:leading-[1.9] prose-p:mb-7 prose-a:text-(--reading-link) hover:prose-a:opacity-80 prose-blockquote:border-terracota prose-blockquote:not-italic"
            style={{
              "--tw-prose-body": readingTheme.text,
              "--tw-prose-headings": readingTheme.text,
              "--tw-prose-bold": readingTheme.strong,
              "--tw-prose-quotes": readingTheme.text,
              "--reading-link": readingTheme.link,
            }}
          >
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {post.content}
            </ReactMarkdown>
          </div>

          {post.tags.length > 0 && (
            <div className="mt-12 border-t border-sand-line pt-5">
              <TopicChips
                topics={post.tags.map((tag) => ({ tag }))}
                linkFor={tagPath}
                label="Temas deste texto"
                className="flex-wrap"
              />
            </div>
          )}

          <InstagramComments postUrl={post.instagram} />

          {/* Celular: empilhados, o próximo primeiro. md:: duas colunas, com o
              próximo sempre à direita, mesmo sozinho. */}
          {(olderPost || newerPost) && (
            <nav
              aria-label="Navegação entre crônicas"
              className="mt-7 flex flex-col gap-2.5 md:grid md:grid-cols-2 md:gap-4"
            >
              {newerPost && (
                <AdjacentLink
                  post={newerPost}
                  label="próximo →"
                  className="md:col-start-2 md:row-start-1 md:text-right"
                />
              )}
              {olderPost && (
                <AdjacentLink
                  post={olderPost}
                  label="← anterior"
                  className="md:col-start-1 md:row-start-1"
                />
              )}
            </nav>
          )}
        </article>

        {related.length > 0 && (
          <section
            aria-labelledby="relacionados"
            className="mt-4 bg-sand/45 pb-2 pt-8 md:mt-10 md:pb-6 md:pt-12"
          >
            <div className="mx-auto w-full max-w-280 px-5 md:px-8 lg:px-6">
              <SectionHeading id="relacionados" title="Se você gostou deste" />
              <div className="-mx-5 border-b border-sand-line md:mx-0 md:grid md:grid-cols-2 md:gap-7 md:border-b-0 lg:grid-cols-3">
                {related.map((item) => (
                  <CronicaCard key={item.slug} post={item} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {!focusMode && <Footer />}
      {!focusMode && <BottomTabBar />}

      <ReadingBar
        visible={barVisible}
        progress={progress}
        fontSize={fontSize}
        onFontSizeChange={setFontSize}
        theme={theme}
        onThemeChange={setTheme}
        readingTheme={readingTheme}
        focusMode={focusMode}
        onToggleFocusMode={() => setFocusMode((current) => !current)}
        shareTitle={post.title}
        shareText={post.excerpt}
      />
    </div>
  );
}

function AdjacentLink({ post, label, className = "" }) {
  return (
    <Link
      to={`/posts/${post.slug}`}
      className={`block rounded-[14px] border border-sand-line px-4 py-3.5 no-underline transition-soft hover:border-moss ${className}`}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
        {label}
      </span>
      <span className="mt-1 block font-display text-[21px] leading-[1.12] text-ink">
        {post.title}
      </span>
    </Link>
  );
}
