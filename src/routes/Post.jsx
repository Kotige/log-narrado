import { useRef } from "react";
import { useParams, Link } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getPostBySlug } from "../lib/posts";
import { getAdjacentPosts } from "../lib/postsSummary";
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
          className="mx-auto max-w-3xl px-6 pb-24 pt-10 md:pt-14"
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

          {(olderPost || newerPost) && (
            <nav
              aria-label="Navegação entre posts"
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16 pt-8"
              style={{ borderTop: `1px solid ${readingTheme.text}22` }}
            >
              {olderPost ? (
                <Link
                  to={`/posts/${olderPost.slug}`}
                  className="flex flex-col gap-2 rounded p-5 transition-opacity hover:opacity-80"
                  style={{ border: `1px solid ${readingTheme.text}33` }}
                >
                  <span
                    style={{ color: readingTheme.accent }}
                    className="font-mono text-[11px] uppercase tracking-wide"
                  >
                    ← post anterior
                  </span>
                  <span className="font-display text-xl leading-snug">
                    {olderPost.title}
                  </span>
                  <span className="font-mono text-xs opacity-70">
                    {olderPost.category}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {newerPost ? (
                <Link
                  to={`/posts/${newerPost.slug}`}
                  className="flex flex-col items-end gap-2 rounded p-5 text-right transition-opacity hover:opacity-80"
                  style={{ border: `1px solid ${readingTheme.text}33` }}
                >
                  <span
                    style={{ color: readingTheme.accent }}
                    className="font-mono text-[11px] uppercase tracking-wide"
                  >
                    próximo post →
                  </span>
                  <span className="font-display text-xl leading-snug">
                    {newerPost.title}
                  </span>
                  <span className="font-mono text-xs opacity-70">
                    {newerPost.category}
                  </span>
                </Link>
              ) : (
                <div />
              )}
            </nav>
          )}
        </article>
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
