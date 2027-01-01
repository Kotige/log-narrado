import { Link } from "react-router-dom";

// Trilha "Início / Crônicas / 04", só a partir de md: (no celular o Header
// mostra o caminho de volta, ex.: "‹ Crônicas").
// `items`: [{ label, to }]; o último item, sem `to`, é a página atual.
export default function Breadcrumbs({ items, className = "" }) {
  return (
    <nav aria-label="Trilha" className={`hidden md:block ${className}`}>
      <ol className="flex flex-wrap gap-2 font-mono text-[12px] uppercase tracking-[0.06em] text-muted">
        {items.map(({ label, to }, index) => (
          <li key={`${index}-${label}`} className="flex gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {to ? (
              <Link
                to={to}
                className="-my-1.5 inline-block py-1.5 no-underline transition-soft hover:text-moss"
              >
                {label}
              </Link>
            ) : (
              <span aria-current="page">{label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
