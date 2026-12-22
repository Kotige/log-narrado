import { Link } from "react-router-dom";

// Título das seções da Home: número em mono (01, 02…), título em serifa e,
// opcionalmente, um link à direita (ex.: "Todas"). `linkHint` completa o
// texto do link só para leitores de tela ("Todas" → "Todas as crônicas").
// A partir de md:, um filete embaixo separa o título do conteúdo.
export default function SectionHeading({
  id,
  number,
  title,
  linkTo,
  linkLabel,
  linkHint,
}) {
  return (
    <div className="mb-1 flex items-baseline justify-between gap-4 pb-3 md:mb-6 md:border-b md:border-sand-line">
      <h2
        id={id}
        className="font-display text-[28px] leading-none text-ink md:text-[32px]"
      >
        {number && (
          <span
            aria-hidden="true"
            className="mr-2 align-middle font-mono text-[11px] text-moss"
          >
            {number}
          </span>
        )}
        {title}
      </h2>

      {linkTo && (
        <Link
          to={linkTo}
          className="-my-3 shrink-0 py-3 text-sm font-semibold text-moss no-underline hover:text-moss-dark hover:underline hover:underline-offset-4"
        >
          {linkLabel}
          {linkHint && <span className="sr-only"> {linkHint}</span>}
        </Link>
      )}
    </div>
  );
}
