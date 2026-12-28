import { useEffect, useRef, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomTabBar from "../components/BottomTabBar";
import Breadcrumbs from "../components/Breadcrumbs";
import GenreBadge from "../components/GenreBadge";
import ReadingProgressBar from "../components/ReadingProgressBar";
import ReadingBar from "../components/ReadingBar";
import { findContoBySlug, getConto, getRelatedContos } from "../lib/contos";
import { formatDate } from "../lib/date";
import { readingTokenStyle } from "../lib/readingThemes";
import {
  getReadingProgress,
  getScrollTopForProgress,
} from "../lib/readingProgress";
import useReadingPreferences from "../hooks/useReadingPreferences";
import useFocusMode from "../hooks/useFocusMode";
import useReadingProgress from "../hooks/useReadingProgress";
import useDocumentMeta from "../hooks/useDocumentMeta";
import NotFound from "./NotFound";

// O progresso é salvo como fração do conto (0 a 1), não em pixels: assim a
// posição continua certa mesmo se o tamanho da fonte ou da tela mudar.
const MIN_PROGRESS_TO_RESUME = 0.05;
const FINISHED_PROGRESS = 0.97;
const SAVE_INTERVAL_MS = 500;

// `id` é o slug do conto (avulso) ou "série/conto"; para contos avulsos a
// chave continua a mesma de antes das séries.
function progressKey(id) {
  return `fabulario:progresso:${id}`;
}

function loadSavedProgress(id) {
  try {
    const saved = Number(localStorage.getItem(progressKey(id)));
    if (saved >= MIN_PROGRESS_TO_RESUME && saved < FINISHED_PROGRESS) {
      return saved;
    }
  } catch {
    // localStorage indisponível (modo privado, etc.)
  }
  return null;
}

export default function Conto() {
  const { serie = "", slug } = useParams();
  const conto = getConto(serie, slug);

  if (!conto) {
    // Endereço antigo ou com a série errada (ex.: um conto avulso que passou
    // a fazer parte de uma série): leva ao endereço certo, se houver.
    const moved = findContoBySlug(slug);
    if (moved) return <Navigate to={moved.path} replace />;

    return (
      <NotFound
        title="Conto não encontrado"
        message="Esse conto não existe ou mudou de endereço."
        backTo="/fabulario"
        backLabel="← Voltar pro Fabulário"
      />
    );
  }

  // `key` faz o estado (banner, progresso) recomeçar ao ir de um conto para
  // outro pelo "Mais como esse" — a rota é a mesma, então sem isso o
  // componente seria reaproveitado.
  return <ContoContent key={conto.id} conto={conto} />;
}

function ContoContent({ conto }) {
  const related = getRelatedContos(conto);
  const articleRef = useRef(null);
  // O percentual continua medido sobre o conto inteiro (articleRef), como o
  // progresso salvo e o aviso de "continuar de onde parei"; a barra de
  // leitura segue o corpo do texto, para sumir antes do "Mais como esse".
  const textRef = useRef(null);

  const [focusMode, setFocusMode] = useFocusMode();
  const { progress, barVisible } = useReadingProgress({
    progressRef: articleRef,
    textRef,
  });
  const { fontSize, setFontSize, theme, setTheme, readingTheme } =
    useReadingPreferences();

  // Progresso salvo e visibilidade do banner calculados juntos, uma única
  // vez, na primeira renderização — nada de useEffect + setState aqui.
  const [resumeState, setResumeState] = useState(() => {
    const savedProgress = loadSavedProgress(conto.id);
    return { savedProgress, showResumeBanner: savedProgress !== null };
  });
  const { savedProgress, showResumeBanner } = resumeState;

  useDocumentMeta({
    title: conto.title,
    description: conto.excerpt || undefined,
    image: conto.cover || undefined,
    type: "article",
  });

  // Salva o progresso enquanto o leitor avança — no máximo a cada
  // SAVE_INTERVAL_MS, e mais uma vez ao sair da página. Ao chegar ao fim,
  // apaga o registro para o banner não aparecer para sempre.
  useEffect(() => {
    let timeout = null;

    function saveProgress() {
      timeout = null;
      const element = articleRef.current;
      if (!element) return;

      const progress = getReadingProgress(element);
      try {
        if (progress >= FINISHED_PROGRESS) {
          localStorage.removeItem(progressKey(conto.id));
        } else if (progress >= MIN_PROGRESS_TO_RESUME) {
          localStorage.setItem(progressKey(conto.id), progress.toFixed(4));
        }
      } catch {
        // ignora
      }
    }

    function handleScroll() {
      if (timeout === null) {
        timeout = setTimeout(saveProgress, SAVE_INTERVAL_MS);
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("pagehide", saveProgress);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("pagehide", saveProgress);
      if (timeout !== null) clearTimeout(timeout);
    };
  }, [conto.id]);

  function resumeReading() {
    if (articleRef.current) {
      // Quem pede menos movimento vai direto ao ponto, sem rolagem animada
      // (a regra de CSS do index.css não alcança a rolagem feita por script).
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({
        top: getScrollTopForProgress(articleRef.current, savedProgress),
        behavior: reduceMotion ? "auto" : "smooth",
      });
    }
    setResumeState((s) => ({ ...s, showResumeBanner: false }));
  }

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

      <main
        id="conteudo"
        ref={articleRef}
        className="mx-auto flex w-full max-w-170 flex-col gap-8 px-8 py-20"
        style={{ fontSize: `${fontSize}px` }}
      >
        {/* Cabeçalho do conto */}
        <div className="flex flex-col gap-5">
          <Breadcrumbs
            items={[
              { label: "Início", to: "/" },
              { label: "Fabulário", to: "/fabulario" },
              ...(conto.seriesSlug
                ? [
                    {
                      label: conto.series,
                      to: `/fabulario/${conto.seriesSlug}`,
                    },
                    { label: conto.part ? `Parte ${conto.part}` : conto.title },
                  ]
                : [{ label: conto.title }]),
            ]}
          />

          {conto.cover && (
            <img
              src={conto.cover}
              alt={`Capa de ${conto.title}`}
              className="aspect-video w-full rounded-sm border object-cover"
              style={{ borderColor: readingTheme.text, opacity: 0.9 }}
            />
          )}

          <div className="flex flex-wrap items-center gap-3">
            <GenreBadge genre={conto.genre} />
            <time
              dateTime={conto.date}
              className="font-mono text-[11px] uppercase tracking-[0.06em] opacity-70"
            >
              {formatDate(conto.date)}
            </time>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] opacity-70">
              ~{conto.readingTime} min de leitura
            </span>
          </div>

          <h1
            className="font-display leading-tight"
            style={{ fontSize: `${fontSize * 2}px` }}
          >
            {conto.title}
          </h1>

          {conto.seriesSlug && (
            <p className="font-mono text-[12px] uppercase tracking-[0.06em] opacity-70">
              <Link
                to={`/fabulario/${conto.seriesSlug}`}
                className="underline underline-offset-4"
              >
                {conto.series}
              </Link>
              {conto.part && ` — Parte ${conto.part}`}
            </p>
          )}

          {conto.contentWarning && (
            <div
              className="border-l-2 px-4 py-2 text-sm leading-relaxed opacity-90"
              style={{ borderColor: readingTheme.accent }}
            >
              <strong className="font-mono text-[11px] uppercase tracking-[0.06em]">
                Aviso de conteúdo:
              </strong>{" "}
              {conto.contentWarning}
            </div>
          )}
        </div>

        {/* Banner de "continuar de onde parei" */}
        {showResumeBanner && (
          <div
            className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3 text-sm"
            style={{ borderColor: readingTheme.text, opacity: 0.9 }}
          >
            <span>
              Você já leu {Math.round(savedProgress * 100)}% deste conto.
            </span>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={resumeReading}
                className="font-mono text-[11px] uppercase tracking-[0.06em] underline"
              >
                Continuar de onde parei
              </button>
              <button
                type="button"
                onClick={() =>
                  setResumeState((s) => ({ ...s, showResumeBanner: false }))
                }
                className="font-mono text-[11px] uppercase tracking-[0.06em] opacity-60"
              >
                Ler do início
              </button>
            </div>
          </div>
        )}

        {/* Corpo do conto */}
        <div
          ref={textRef}
          className="flex flex-col gap-5"
          style={{ lineHeight: 1.8 }}
        >
          <ReactMarkdown
            components={{
              p: (props) => <p className="leading-relaxed" {...props} />,
              h2: (props) => (
                <h2
                  className="font-display pt-4"
                  style={{ fontSize: `${fontSize * 1.4}px` }}
                  {...props}
                />
              ),
              h3: (props) => (
                <h3
                  className="font-display pt-2"
                  style={{ fontSize: `${fontSize * 1.2}px` }}
                  {...props}
                />
              ),
              blockquote: (props) => (
                <blockquote
                  className="torn-paper flex flex-col gap-5 py-5 pr-5 pl-7 sm:pr-7 sm:pl-9"
                  style={{ backgroundColor: readingTheme.paper }}
                  {...props}
                />
              ),
              // Bloco de código (entre três crases) vira uma folha
              // datilografada: papel como o das folhas citadas, mas sem a
              // margem rasgada, e letra de máquina um pouco menor que a da
              // leitura. As quebras e os espaços do texto são mantidos, mas uma
              // linha que não cabe na tela quebra, em vez de empurrar a página
              // para o lado no celular.
              pre: (props) => (
                <pre
                  className="whitespace-pre-wrap px-5 py-5 font-mono wrap-anywhere sm:px-7"
                  style={{
                    backgroundColor: readingTheme.paper,
                    fontSize: `${Math.max(13, Math.round(fontSize * 0.8))}px`,
                    lineHeight: 1.6,
                  }}
                  {...props}
                />
              ),
            }}
          >
            {conto.content}
          </ReactMarkdown>
        </div>

        {/* Mais como esse */}
        {related.length > 0 && (
          <div
            className="mt-8 flex flex-col gap-5 border-t pt-8"
            style={{ borderColor: readingTheme.text, opacity: 0.95 }}
          >
            <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] opacity-70">
              Mais como esse
            </h2>

            <div className="flex flex-col gap-4">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={item.path}
                  className="flex flex-col gap-1 no-underline"
                >
                  <span className="font-display text-lg">{item.title}</span>
                  <span className="text-sm opacity-70">{item.excerpt}</span>
                </Link>
              ))}
            </div>
          </div>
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
        shareTitle={conto.title}
        shareText={conto.excerpt}
      />
    </div>
  );
}
