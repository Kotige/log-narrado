import { Link } from "react-router-dom";
import { formatDate } from "../../lib/date";
import { highlightParts, tagPath } from "../../lib/postFilters";

// Card de crônica (Home e /posts).
// Celular: item de lista de ponta a ponta, entre filetes, com o toque
// escurecendo o fundo. md:: card em grade, com filete escuro em cima e até
// três temas. `className` permite à Home esconder um card em certas larguras.
//
// O card inteiro continua clicável, mas o link é só o título: a área dele
// (`after:inset-0`) se estende sobre o card. Assim os temas podem ser links
// próprios — um link dentro de outro não é permitido — e ficam por cima
// dessa área (`relative z-10`). De quebra, o leitor de tela ouve só o título
// como nome do link, em vez do card inteiro.
//
// `highlight`: o texto filtrado em /posts, destacado no título, no resumo e
// nos temas — os três lugares onde o filtro procura.
export default function CronicaCard({ post, highlight = "", className = "" }) {
  return (
    <article
      className={`group relative border-t border-sand-line px-5 py-4 active:bg-sand/60 md:border-t-ink md:px-0 md:pb-0 md:pt-4.5 md:active:bg-transparent ${className}`}
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-muted">
        <time dateTime={post.date}>{formatDate(post.date)}</time> · ~
        {post.readingTime} min
      </span>

      <h3 className="my-1.25 font-display text-[25px] leading-[1.1] text-ink transition-colors duration-150 group-hover:text-moss-dark">
        <Link
          to={`/posts/${post.slug}`}
          className="no-underline after:absolute after:inset-0"
        >
          <Highlighted text={post.title} query={highlight} />
        </Link>
      </h3>

      <p className="text-[14.5px] leading-[1.45] text-muted">
        <Highlighted text={post.excerpt} query={highlight} />
      </p>

      {post.tags.length > 0 && (
        <ul
          aria-label="Temas"
          className="relative z-10 mt-2.5 hidden w-fit flex-wrap gap-x-1 md:flex"
        >
          {post.tags.slice(0, 3).map((tag) => (
            <li key={tag}>
              <Link
                to={tagPath(tag)}
                className="inline-block py-1 pr-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-terracota-dark no-underline underline-offset-3 hover:underline"
              >
                #<Highlighted text={tag} query={highlight} />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

// O texto com os trechos encontrados marcados em <mark>, no tom de sálvia
// claro do protótipo (a cor do texto não muda).
function Highlighted({ text, query }) {
  if (!query.trim()) return text;
  return highlightParts(text, query).map((part, index) =>
    part.match ? (
      <mark key={index} className="rounded-[3px] bg-terracota/20 text-inherit">
        {part.text}
      </mark>
    ) : (
      part.text
    ),
  );
}
