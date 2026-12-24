import { Link } from "react-router-dom";

// Chips de tema: "todos" (opcional) e um chip por tema, com a contagem.
// Cada chip é um link, então o filtro escolhido entra no histórico do
// navegador e o "voltar" desfaz a escolha.
// - `topics`: [{ tag, count }].
// - `linkFor(tag)`: o endereço de cada chip; `null` é o chip "todos".
// - `activeTag`: o tema selecionado, se houver; `showAll` mostra o "todos".
// - `className`: o arranjo da lista (rolagem lateral, quebra de linha…).
export default function TopicChips({
  topics,
  linkFor,
  activeTag = "",
  showAll = false,
  label = "Temas",
  className = "",
}) {
  const chips = showAll ? [{ tag: null }, ...topics] : topics;

  return (
    <ul aria-label={label} className={`flex gap-2 ${className}`}>
      {chips.map(({ tag, count }) => {
        const active = tag === null ? !activeTag : tag === activeTag;
        return (
          <li key={tag ?? "todos"} className="shrink-0">
            <Link
              to={linkFor(tag)}
              aria-current={active ? "true" : undefined}
              className={`flex h-11 items-center gap-1.5 rounded-full border px-3.5 font-mono text-[12px] uppercase tracking-[0.06em] no-underline transition-soft md:h-9 ${
                active
                  ? "border-moss-dark bg-moss-dark text-bg"
                  : "border-sand-line text-ink hover:border-moss hover:bg-sand"
              }`}
            >
              {tag === null ? "todos" : `#${tag}`}
              {count !== undefined && (
                <span className={active ? "text-bg/75" : "text-muted"}>
                  {count}
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
