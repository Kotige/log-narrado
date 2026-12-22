import { Link } from "react-router-dom";
import { genreLabel } from "../../data/genres";

// Card "Novo no Fabulário" da Home: capa pequena, gênero e duração, título e
// sinopse cortada (2 linhas no celular, 3 a partir de lg:, quando o card tem
// mais altura ao lado do destaque). O card inteiro é o link para o conto.
export default function FabularioMini({ conto }) {
  return (
    <Link
      to={conto.path}
      className="group grid grid-cols-[84px_1fr] gap-3.5 rounded-2xl border border-sand-line p-3 no-underline transition-colors duration-150 hover:border-terracota active:border-terracota lg:grid-cols-[96px_1fr] lg:gap-4 lg:p-3.5"
    >
      {conto.cover ? (
        // Decorativa: o título do conto já está ao lado.
        <img
          src={conto.cover}
          alt=""
          width={600}
          height={900}
          decoding="async"
          className="aspect-2/3 w-full rounded-lg bg-sand object-cover"
        />
      ) : (
        <div aria-hidden="true" className="aspect-2/3 rounded-lg bg-sand" />
      )}

      <div className="min-w-0">
        <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-terracota-dark">
          {genreLabel(conto.genre)} · ~{conto.readingTime} min
        </span>
        <span className="mb-1.25 mt-1 block font-display text-[22px] leading-[1.08] text-ink transition-colors duration-150 group-hover:text-moss-dark lg:text-[23px]">
          {conto.title}
        </span>
        <p className="line-clamp-2 text-[13.5px] leading-[1.4] text-muted lg:line-clamp-3">
          {conto.excerpt}
        </p>
        <span className="mt-2 hidden text-sm font-semibold text-moss group-hover:underline group-hover:underline-offset-4 lg:inline-block">
          Ler o conto →
        </span>
      </div>
    </Link>
  );
}
