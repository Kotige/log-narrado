import Layout from "../components/Layout";
import AuthorBio from "../components/AuthorBio";
import AuthorHero from "../components/AuthorHero";
import AuthorNow from "../components/AuthorNow";
import AuthorStart from "../components/AuthorStart";
import ContactBand from "../components/ContactBand";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { ESTANTE_DESCRIPTION } from "../data/site";
import { pickNow, pickStart } from "../lib/aboutPicks";
import { estante } from "../lib/estante";
import { entries, entryMeta } from "../lib/fabularioSummary";
import { posts } from "../lib/postsSummary";

// Página Sobre: quem escreve, o que está fazendo agora e por onde começar a
// ler. Os cards vêm dos posts, do Fabulário e da Estante, então acompanham o
// blog sem edição manual.
export default function Autor() {
  useDocumentMeta({
    title: "Sobre",
    description:
      "Quem escreve o Log Narrado: professor de física em transição para a ciência de dados, que escreve crônicas e contos.",
  });

  const month = estante[0];
  const { writing, studying, reading } = pickNow({ entries, month });
  const { post, entry } = pickStart({ posts, entries });

  const startItems = [
    post && {
      to: `/posts/${post.slug}`,
      label: "Uma crônica",
      title: post.title,
      text: post.excerpt,
    },
    entry && {
      to: entry.path,
      label: entry.kind === "series" ? "Uma série" : "Um conto",
      title: entry.title,
      text: entry.excerpt,
    },
    month && {
      to: "/estante",
      label: "Um mês",
      title: "Estante",
      text: ESTANTE_DESCRIPTION,
    },
  ].filter(Boolean);

  return (
    <Layout>
      <AuthorHero />
      <AuthorBio />
      <div className="mx-auto max-w-280 px-5 pb-14 md:px-8 md:pb-18 lg:px-6">
        <AuthorNow
          number="01"
          writing={
            writing && {
              to: writing.path,
              title: writing.title,
              detail: entryMeta(writing),
            }
          }
          studying={studying}
          reading={reading}
          hasEstante={Boolean(month)}
        />
        <AuthorStart number="02" items={startItems} />
      </div>
      <ContactBand />
    </Layout>
  );
}
