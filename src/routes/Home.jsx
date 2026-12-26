import Layout from "../components/Layout";
import Hero from "../components/Hero";
import FabularioMini from "../components/FabularioMini";
import AuthorMini from "../components/AuthorMini";
import CronicaCard from "../components/CronicaCard";
import SectionHeading from "../components/SectionHeading";
import FabularioBand from "../components/FabularioBand";
import FollowBlock from "../components/FollowBlock";
import EstanteSection from "../components/EstanteSection";
import { estante } from "../lib/estante";
import TopicChips from "../components/TopicChips";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { getLatestConto } from "../lib/fabularioSummary";
import { tagPath } from "../lib/postFilters";
import { getAllTags, getRecentPosts } from "../lib/postsSummary";

export default function Home() {
  useDocumentMeta();
  const latestConto = getLatestConto();
  // As crônicas seguintes à do destaque: 3 no celular (lista), 4 no md:
  // (grade 2 × 2) e 3 no lg: (uma linha). A quarta só aparece no md:.
  const recentPosts = getRecentPosts(4);
  const topics = getAllTags();

  return (
    <Layout className="flex flex-col">
      {/* Largura de leitura da Home (1120 px). Faixas de ponta a ponta, como a
          do Fabulário, ficam fora deste contêiner. */}
      <div className="mx-auto w-full max-w-280 px-5 md:px-8 lg:px-6">
        {/* Primeira dobra: o destaque e, ao lado (lg:) ou abaixo, o conto mais
            recente e o autor — os dois trilhos do blog logo de cara.
            md:: o card do Fabulário e o do autor ficam lado a lado.
            lg:: destaque à esquerda, coluna à direita com filete. */}
        <div className="lg:grid lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-14 lg:pt-6">
          <Hero />

          <aside
            aria-labelledby={latestConto ? "novo-no-fabulario" : undefined}
            aria-label={latestConto ? undefined : "Sobre o autor"}
            className="flex flex-col gap-4 pt-7 md:grid md:grid-cols-[1.1fr_1fr] md:items-stretch md:gap-5 md:pt-9 lg:flex lg:gap-5.5 lg:border-l lg:border-sand-line lg:pl-8 lg:pt-10"
          >
            {latestConto && (
              <div className="flex flex-col gap-2.5 md:contents">
                <h2
                  id="novo-no-fabulario"
                  className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted md:col-span-2 md:-mb-2.5 lg:-mb-3"
                >
                  Novo no Fabulário
                </h2>
                <FabularioMini conto={latestConto} />
              </div>
            )}
            <AuthorMini />
          </aside>
        </div>

        {recentPosts.length > 0 && (
          <section
            aria-labelledby="cronicas-recentes"
            className="mt-10 md:mt-14"
          >
            <SectionHeading
              id="cronicas-recentes"
              number="01"
              title="Crônicas recentes"
              linkTo="/posts"
              linkLabel="Todas"
              linkHint="as crônicas"
            />
            {/* O filete de baixo fica na lista (e não no último card) porque,
                no celular, o último card da lista pode estar escondido. */}
            <div className="-mx-5 border-b border-sand-line md:mx-0 md:grid md:grid-cols-2 md:gap-7 md:border-b-0 lg:grid-cols-3">
              {recentPosts.map((post, index) => (
                <CronicaCard
                  key={post.slug}
                  post={post}
                  className={index === 3 ? "hidden md:block lg:hidden" : ""}
                />
              ))}
            </div>
          </section>
        )}

        {/* Todos os temas, do mais usado ao menos usado. No celular, uma
            linha que rola para o lado (encaixando em cada chip); a partir de
            md:, os chips quebram linha. */}
        {topics.length > 0 && (
          <section
            aria-labelledby="explorar-por-tema"
            className="mt-12 md:mt-16"
          >
            <SectionHeading
              id="explorar-por-tema"
              number="02"
              title="Explorar por tema"
            />
            <TopicChips
              topics={topics}
              linkFor={tagPath}
              className="-mx-5 snap-x snap-mandatory scroll-px-5 overflow-x-auto px-5 py-0.5 [scrollbar-width:none] *:snap-start md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
            />
          </section>
        )}
      </div>

      <FabularioBand number="03" />

      <div className="mx-auto w-full max-w-280 px-5 pb-14 pt-10 md:px-8 md:pb-18 md:pt-14 lg:px-6">
        {/* O mês mais recente da Estante; se ainda não houver nenhum, a
          seção não aparece. */}
        {estante.length > 0 && (
          <EstanteSection
            month={estante[0]}
            number="04"
            hasPrevious={estante.length > 1}
          />
        )}
        <FollowBlock />
      </div>
    </Layout>
  );
}
