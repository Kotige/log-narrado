import Layout from "../components/Layout";
import AuthorBio from "../components/AuthorBio";
import AuthorHero from "../components/AuthorHero";
import useDocumentMeta from "../hooks/useDocumentMeta";

export default function Autor() {
  useDocumentMeta({
    title: "Sobre",
    description:
      "Quem escreve o Log Narrado: professor de física em transição para a ciência de dados, que escreve crônicas e contos.",
  });

  return (
    <Layout>
      <AuthorHero />
      <AuthorBio />
    </Layout>
  );
}
