import Layout from "../components/Layout";
import FabularioCard from "../components/FabularioCard";
import ProjectIcon from "../components/ProjectIcon";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { contosCount, fabularioEntries } from "../lib/contos";
import { getProjectCategory } from "../data/projects";

const fabulario = getProjectCategory("fabulario");

export default function FabularioIndex() {
  useDocumentMeta({
    title: fabulario.label,
    description: fabulario.description,
  });

  return (
    <Layout className="mx-auto flex w-full max-w-300 flex-col gap-10 px-8 py-20">
      <div className="flex flex-col gap-2 text-center items-center">
        <ProjectIcon slug="fabulario" size={40} className="text-moss-dark" />
        <h1 className="font-display text-4xl text-ink">{fabulario.label}</h1>
        <p className="md:px-60">{fabulario.longDescription}</p>
      </div>

      {fabularioEntries.length === 0 ? (
        <p className="text-sm text-muted">
          O Log Narrado é um projeto vivo — ele não nasce pronto, e sim cresce e
          se aprimora aos poucos, um pedaço de cada vez. Essa categoria ainda
          não está sendo construída; volte em breve para acompanhar o que for
          surgindo por aqui.
        </p>
      ) : (
        <div className="grid w-full grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-4">
          {fabularioEntries.map((entry) =>
            entry.kind === "series" ? (
              <FabularioCard
                key={`serie-${entry.slug}`}
                to={entry.path}
                title={entry.title}
                cover={entry.cover}
                genre={entry.genre}
                eyebrow="Série"
                meta={contosCount(entry.contos.length)}
                excerpt={entry.excerpt}
              />
            ) : (
              <FabularioCard
                key={entry.slug}
                to={entry.path}
                title={entry.title}
                cover={entry.cover}
                genre={entry.genre}
                meta={`~${entry.readingTime} min`}
                excerpt={entry.excerpt}
              />
            ),
          )}
        </div>
      )}
    </Layout>
  );
}
