import { AUTHOR } from "../../data/site";

const BODY = "mb-[1.3em] text-[17px] leading-[1.8] md:text-[18px]";

// A bio da página Sobre, em texto corrido numa coluna central: abertura em
// serifa com letra capitular, corpo em Manrope, uma citação destacada, fecho
// em itálico e assinatura.
// A citação repete um trecho do segundo parágrafo, então fica escondida do
// leitor de tela. Em md: ela avança um pouco para fora da coluna.
export default function AuthorBio() {
  return (
    <article
      aria-label="Biografia"
      className="mx-auto max-w-180 px-5 pb-2 pt-7 text-ink md:px-8 md:pt-14"
    >
      <p className="mb-[1.3em] font-display text-[22px] leading-[1.4] first-letter:float-left first-letter:pr-2.5 first-letter:pt-1.5 first-letter:text-[3.3em] first-letter:leading-[0.82] first-letter:text-moss-dark md:text-[28px]">
        Dou aulas de física, mas sigo numa trajetória em transição, não um ciclo
        que volta ao ponto de partida, mas sim um deslocamento, uma reta que
        muda de direção sem previsão de retorno. Levo comigo o que já sabia de
        física, estatística, matemática e vou testando esse conhecimento em
        terreno desconhecido, aprendendo a ser um cientista de dados.
      </p>
      <p className={BODY}>
        Escrevo há anos: crio mundos de fantasia, futuros possíveis e
        impossíveis, contos que nascem de perguntas sem resposta fácil. Mais
        recentemente, tenho escrito crônicas onde a física, a tecnologia e a
        programação escapam da abstração e se misturam ao cotidiano, um jeito de
        encontrar poesia onde normalmente só se procura por lógica.
      </p>
      <p className={BODY}>
        O Log Narrado nasceu para abrigar essas histórias, mas também para ser
        um diário aberto, um lugar onde registro essa travessia entre duas
        carreiras e o que vou construindo fica visível, ainda que em obras.
      </p>
      <blockquote
        aria-hidden="true"
        className="mb-7 mt-2 border-l-2 border-terracota py-5.5 pl-5 font-display text-[28px] italic leading-[1.2] text-moss-dark md:-mx-10 md:mb-9 md:mt-4 md:pl-9 md:text-[38px]"
      >
        “Um jeito de encontrar poesia onde normalmente só se procura por
        lógica.”
      </blockquote>
      <p className={BODY}>
        Fora das telas, desacelero com RPG e cozy games. Às vezes troco tudo
        isso pela quadra: o vôlei é onde consigo desligar de vez, sem cálculo,
        sem terminal, sem preocupações.
      </p>
      <p className="mb-[1.3em] mt-2 border-t border-sand-line pt-5.5 font-display text-[22px] italic leading-[1.45] text-moss-dark md:text-[25px]">
        Como toda travessia, este blog é um processo. Ele se escreve devagar,
        com ajustes de rota pelo caminho, um caderno de campo que cresce junto
        comigo, enquanto eu ainda estou aprendendo a lê-lo.
      </p>
      <p
        aria-hidden="true"
        className="text-right font-display text-[30px] italic leading-none text-ink"
      >
        {AUTHOR.name}
      </p>
    </article>
  );
}
