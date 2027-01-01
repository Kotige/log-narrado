import Breadcrumbs from "../Breadcrumbs";
import { AUTHOR } from "../../data/site";

// Abertura da página Sobre: nome bem grande, foto com um bloco sálvia
// deslocado atrás e a frase do autor, sobre um quadriculado leve
// (.grid-paper, no index.css).
// Celular: nome e foto na mesma linha e a frase embaixo, na largura toda, para
// a bio começar já na primeira tela. md:: a foto cresce e ocupa a altura do
// nome e da frase.
export default function AuthorHero() {
  return (
    <section
      aria-labelledby="autor-nome"
      className="grid-paper relative overflow-hidden border-b border-sand-line"
    >
      <div className="relative mx-auto grid max-w-280 grid-cols-[1fr_auto] items-end gap-x-4 gap-y-3.5 px-5 py-7 md:gap-x-10 md:gap-y-4.5 md:px-8 md:py-14 lg:px-6">
        <div>
          <Breadcrumbs
            items={[{ label: "Início", to: "/" }, { label: "Sobre" }]}
            className="mb-4"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-terracota-dark">
            Quem escreve
          </span>
          <h1
            id="autor-nome"
            className="mt-2 text-[68px] leading-[0.9] tracking-[-0.02em] text-ink md:text-[104px] lg:text-[132px]"
          >
            {AUTHOR.name}
          </h1>
        </div>

        <div className="relative mb-2.5 mr-2 size-23 md:row-span-2 md:mr-2.5 md:size-50 md:self-center lg:size-65">
          <span
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-2 rounded-[22px] bg-terracota/85 md:translate-x-2.5 md:translate-y-2.5 md:rounded-[28px]"
          />
          <img
            src={AUTHOR.avatar}
            alt={AUTHOR.avatarAlt}
            width={320}
            height={320}
            className="relative size-full rounded-[22px] border border-sand-line object-cover md:rounded-[28px]"
          />
        </div>

        <p className="col-span-2 font-display text-[22px] italic leading-[1.3] text-ink md:col-span-1 md:max-w-[24ch] md:text-[30px]">
          {AUTHOR.tagline}
        </p>
      </div>
    </section>
  );
}
