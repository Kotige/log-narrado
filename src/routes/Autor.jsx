import Layout from "../components/Layout";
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

      {/* Bio longa */}
      <div className="mx-auto flex max-w-180 flex-col gap-5 px-5 py-7 text-base leading-relaxed text-muted md:px-8 md:py-14">
        <p>
          Dou aulas de física, mas sigo numa trajetória em transição, não um
          ciclo que volta ao ponto de partida, mas sim um deslocamento, uma reta
          que muda de direção sem previsão de retorno. Levo comigo o que já
          sabia de física, estatística, matemática e vou testando esse
          conhecimento em terreno desconhecido, aprendendo a ser um cientista de
          dados.
        </p>
        <p>
          Escrevo há anos: crio mundos de fantasia, futuros possíveis e
          impossíveis, contos que nascem de perguntas sem resposta fácil. Mais
          recentemente, tenho escrito crônicas onde a física, a tecnologia e a
          programação escapam da abstração e se misturam ao cotidiano, um jeito
          de encontrar poesia onde normalmente só se procura por lógica. O Log
          Narrado nasceu para abrigar essas histórias, mas também para ser um
          diário aberto, um lugar onde registro essa travessia entre duas
          carreiras e o que vou construindo fica visível, ainda que em obras.
        </p>

        <p>
          Fora das telas, desacelero com RPG e cozy games. Às vezes troco tudo
          isso pela quadra: o vôlei é onde consigo desligar de vez, sem cálculo,
          sem terminal, sem preocupações.
        </p>
        <p>
          Como toda travessia, este blog é um processo. Ele se escreve devagar,
          com ajustes de rota pelo caminho, um caderno de campo que cresce junto
          comigo, enquanto eu ainda estou aprendendo a lê-lo.
        </p>
      </div>
    </Layout>
  );
}
