import { Link } from "react-router-dom";
import FabularioCover from "../FabularioCover";

// Card do Fabulário: a capa, com gênero e duração sobre ela, e a sinopse
// embaixo. Usado no índice (contos avulsos e séries) e nos contos de uma
// série. `headingLevel` mantém a hierarquia de títulos certa em cada página.
export default function FabularioCard({
  to,
  title,
  cover,
  meta,
  excerpt,
  headingLevel = 2,
}) {
  return (
    <Link to={to} className="group block no-underline">
      <FabularioCover
        cover={cover}
        title={title}
        meta={meta}
        heading={`h${headingLevel}`}
        className="transition-transform duration-200 motion-safe:group-hover:-translate-y-1"
      />
      {excerpt && (
        <p className="mt-2 line-clamp-3 text-[13px] leading-[1.4] text-muted md:text-[14px]">
          {excerpt}
        </p>
      )}
    </Link>
  );
}
