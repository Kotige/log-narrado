import Layout from "../components/Layout";
import Hero from "../components/Hero";
import FabularioMini from "../components/FabularioMini";
import AuthorMini from "../components/AuthorMini";
import CronicaCard from "../components/CronicaCard";
import SectionHeading from "../components/SectionHeading";
import FabularioBand from "../components/FabularioBand";
import FollowBlock from "../components/FollowBlock";
import RecentPosts from "../components/RecentPosts";
import ProjectsCategories from "../components/ProjectsCategories";
import Sidebar from "../components/Sidebar";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { getLatestConto } from "../lib/contos";
import { getRecentPosts } from "../lib/posts";

export default function Home() {
  useDocumentMeta();
  const latestConto = getLatestConto();
  // As crônicas seguintes à do destaque: duas linhas de três no lg:.
  const recentPosts = getRecentPosts(6);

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
            <div className="-mx-5 md:mx-0 md:grid md:grid-cols-2 md:gap-7 lg:grid-cols-3">
              {recentPosts.map((post) => (
                <CronicaCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}
      </div>

      <FabularioBand number="02" />

      <div className="mx-auto w-full max-w-280 px-5 pb-14 pt-10 md:px-8 md:pb-18 md:pt-14 lg:px-6">
        <FollowBlock />
      </div>

      <section className="flex w-full flex-col px-8 py-16 md:flex-row md:gap-12">
        <div className="w-full md:w-2/3 flex flex-col gap-20">
          <RecentPosts />
          <ProjectsCategories />
        </div>
        <div className="w-full md:w-1/3">
          <Sidebar />
        </div>
      </section>
    </Layout>
  );
}
