import { Link } from "react-router-dom";
import GenreBadge from "../GenreBadge";

// Card de capa vertical do Fabulário, usado para contos avulsos e séries
// (no índice) e para os contos dentro de uma série.
// `eyebrow` é uma linha curta acima do título (ex.: "Série" ou "Parte 2");
// `meta` fica ao lado do gênero (ex.: "~12 min" ou "3 contos").
// `headingLevel` mantém a hierarquia de títulos certa em cada página.
export default function FabularioCard({
  to,
  title,
  cover,
  genre,
  meta,
  eyebrow,
  excerpt,
  headingLevel = 2,
}) {
  const Heading = `h${headingLevel}`;

  return (
    <Link to={to} className="group flex flex-col gap-3 no-underline">
      <div className="aspect-2/3 w-full overflow-hidden border border-sand-line bg-sand">
        {cover && (
          <img
            src={cover}
            alt={`Capa de ${title}`}
            // Tamanho das capas geradas pelo `npm run capas` (2:3). Com largura
            // e altura no HTML, o navegador reserva o espaço antes da imagem
            // chegar e o card não pula ao carregar.
            width={600}
            height={900}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-200 motion-safe:group-hover:scale-105"
          />
        )}
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <GenreBadge genre={genre} />
          {meta && (
            <span className="font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
              {meta}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1">
          {eyebrow && (
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-moss-dark">
              {eyebrow}
            </span>
          )}
          <Heading className="font-display text-lg leading-snug text-ink transition-colors duration-150 group-hover:text-moss-dark">
            {title}
          </Heading>
        </div>

        {excerpt && (
          <p className="line-clamp-3 text-sm leading-relaxed text-muted">
            {excerpt}
          </p>
        )}
      </div>
    </Link>
  );
}
