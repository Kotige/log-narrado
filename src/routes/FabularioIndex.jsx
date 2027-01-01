import Layout from "../components/Layout";
import Breadcrumbs from "../components/Breadcrumbs";
import FabularioCard from "../components/FabularioCard";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { entries, entryMeta } from "../lib/fabularioSummary";
import { getProjectCategory } from "../data/projects";

const fabulario = getProjectCategory("fabulario");

// Índice do Fabulário: uma estante de capas, com contos avulsos e séries do
// mais novo ao mais antigo. Usa o resumo sem texto (lib/fabularioSummary):
// a página não precisa baixar as histórias.
// Grade: 2 colunas no celular, 3 em md:, 4 em lg:.
export default function FabularioIndex() {
  useDocumentMeta({
    title: fabulario.label,
    description: fabulario.description,
  });

  return (
    <Layout className="mx-auto w-full max-w-280 px-5 pb-14 pt-8 md:px-8 md:pb-18 md:pt-14 lg:px-6">
      <Breadcrumbs
        items={[{ label: "Início", to: "/" }, { label: fabulario.label }]}
        className="mb-4"
      />
      <h1 className="font-display text-[46px] leading-none text-ink md:text-[60px]">
        {fabulario.label}
      </h1>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
        {fabulario.intro}
      </p>

      {entries.length === 0 ? (
        <p className="mt-8 text-sm text-muted">
          O Log Narrado é um projeto vivo — ele não nasce pronto, e sim cresce e
          se aprimora aos poucos, um pedaço de cada vez. Essa categoria ainda
          não está sendo construída; volte em breve para acompanhar o que for
          surgindo por aqui.
        </p>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-6 md:mt-8 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
          {entries.map((entry) => (
            <li key={entry.path}>
              <FabularioCard
                to={entry.path}
                title={entry.title}
                cover={entry.cover}
                meta={entryMeta(entry)}
                excerpt={entry.excerpt}
              />
            </li>
          ))}
        </ul>
      )}
    </Layout>
  );
}
