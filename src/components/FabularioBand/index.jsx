import { Link } from "react-router-dom";
import ButtonLink from "../ButtonLink";
import { genreLabel } from "../../data/genres";
import { contosCount, getLatestEntries } from "../../lib/fabularioSummary";

// Duas capas: o layout (duas colunas, a segunda desencontrada no lg:) foi
// pensado para elas. São as entradas mais recentes do índice do Fabulário.
const COVERS = 2;

function entryMeta(entry) {
  const detail =
    entry.kind === "series"
      ? `Série · ${contosCount(entry.contos.length)}`
      : `~${entry.readingTime} min`;
  return `${genreLabel(entry.genre)} · ${detail}`;
}

// As capas já trazem o título desenhado na arte (ver modelo-capas-fabulario),
// então ele não é repetido por cima: fica só para leitores de tela. Embaixo,
// numa sombra, vão o gênero e a duração (ou o número de contos da série).
function Cover({ entry, staggered }) {
  return (
    <li
      className={`w-[62%] shrink-0 snap-start md:w-auto ${
        staggered ? "lg:translate-y-7" : ""
      }`}
    >
      <Link
        to={entry.path}
        className="relative flex aspect-2/3 flex-col justify-end overflow-hidden rounded-[14px] bg-[#2a2f47] no-underline shadow-[0_14px_30px_rgb(10_10_20/0.45)] transition-transform duration-200 hover:-translate-y-1"
      >
        {entry.cover && (
          <img
            src={entry.cover}
            alt=""
            width={600}
            height={900}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <span className="relative bg-linear-to-b from-transparent to-black/70 px-3.5 pb-3.5 pt-10">
          <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-sand">
            {entryMeta(entry)}
          </span>
          {/* Sem capa, o título aparece; com capa, ele já está na arte. */}
          <span
            className={
              entry.cover
                ? "sr-only"
                : "mt-1 block font-display text-[21px] leading-[1.1] text-bg"
            }
          >
            {entry.title}
          </span>
        </span>
      </Link>
    </li>
  );
}

// Faixa escura do Fabulário, de ponta a ponta da tela (fica fora do
// contêiner da Home). O fundo está em .fabulario-band, no index.css.
// Celular: texto em cima e capas numa linha com rolagem lateral.
// md:: texto e capas lado a lado. lg:: a segunda capa desce um pouco.
export default function FabularioBand({ number }) {
  const covers = getLatestEntries(COVERS);

  return (
    <section
      aria-labelledby="fabulario-faixa"
      className="fabulario-band relative mt-12 overflow-hidden pb-10 pt-9 text-[#e7e5ee] md:mt-16 md:py-14"
    >
      <div className="relative mx-auto max-w-280 px-5 md:grid md:grid-cols-[1fr_1.3fr] md:items-center md:gap-10 md:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-18 lg:px-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#c5cbec]">
            {number && (
              <span aria-hidden="true" className="mr-2 text-[#9fbd9a]">
                {number}
              </span>
            )}
            Ficção · contos
          </span>
          <h2
            id="fabulario-faixa"
            className="my-2.5 font-display text-[44px] leading-none text-[#f8f7fa] md:text-[56px]"
          >
            Fabulário
          </h2>
          <p className="mb-5 max-w-[46ch] text-[15px] leading-[1.55] text-[#a3abd6]">
            Contos de fantasia, terror e ficção científica que nascem da mesma
            curiosidade do resto do blog, contados como narrativa.
          </p>
          <ButtonLink
            to="/fabulario"
            variant="none"
            className="bg-terracota-dark text-bg hover:bg-[#e7e5ee] hover:text-[#1c1b23]"
          >
            Abrir o Fabulário
          </ButtonLink>
        </div>

        {covers.length > 0 && (
          <ul
            aria-label="Contos recentes"
            className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:mx-0 md:mt-0 md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:pb-7 [&::-webkit-scrollbar]:hidden"
          >
            {covers.map((entry, index) => (
              <Cover key={entry.path} entry={entry} staggered={index === 1} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
