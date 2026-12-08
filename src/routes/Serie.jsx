import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import Layout from "../components/Layout";
import FabularioCard from "../components/FabularioCard";
import GenreBadge from "../components/GenreBadge";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { contosCount, getSeriesBySlug } from "../lib/contos";
import NotFound from "./NotFound";

export default function Serie() {
  const { slug } = useParams();
  const serie = getSeriesBySlug(slug);

  if (!serie) {
    return (
      <NotFound
        title="Série não encontrada"
        message="Essa série não existe ou mudou de endereço."
        backTo="/projetos/fabulario"
        backLabel="← Voltar pro Fabulário"
      />
    );
  }

  return <SerieContent serie={serie} />;
}

function SerieContent({ serie }) {
  useDocumentMeta({
    title: serie.title,
    description: serie.excerpt || undefined,
    image: serie.cover || undefined,
  });

  return (
    <Layout className="mx-auto flex w-full max-w-300 flex-col gap-10 px-8 py-20">
      <Link
        to="/projetos/fabulario"
        className="font-mono text-[12px] uppercase tracking-[0.06em] text-moss-dark no-underline hover:text-moss"
      >
        ← Fabulário
      </Link>

      <div className="flex max-w-170 flex-col gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <GenreBadge genre={serie.genre} />
          <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
            Série · {contosCount(serie.contos.length)} · ~{serie.readingTime}{" "}
            min de leitura
          </span>
        </div>

        <h1 className="font-display text-4xl leading-tight text-ink">
          {serie.title}
        </h1>

        {serie.excerpt && (
          <p className="text-lg leading-relaxed text-muted">{serie.excerpt}</p>
        )}

        {serie.content && (
          <div className="flex flex-col gap-4 leading-relaxed">
            <ReactMarkdown>{serie.content}</ReactMarkdown>
          </div>
        )}

        {serie.contentWarning && (
          <div className="border-l-2 border-terracota px-4 py-2 text-sm leading-relaxed">
            <strong className="font-mono text-[11px] uppercase tracking-[0.06em]">
              Aviso de conteúdo:
            </strong>{" "}
            {serie.contentWarning}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6">
        <h2 className="font-mono text-[12px] uppercase tracking-[0.08em] text-muted">
          Ordem de leitura
        </h2>

        <ol className="grid w-full grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-4">
          {serie.contos.map((conto, index) => (
            <li key={conto.id}>
              <FabularioCard
                to={conto.path}
                title={conto.title}
                cover={conto.cover}
                genre={conto.genre}
                eyebrow={`Parte ${conto.part || index + 1}`}
                meta={`~${conto.readingTime} min`}
                excerpt={conto.excerpt}
                headingLevel={3}
              />
            </li>
          ))}
        </ol>
      </div>
    </Layout>
  );
}
