import { Link } from "react-router-dom";
import ButtonLink from "../ButtonLink";
import { getLatestPost } from "../../lib/postsSummary";
import { formatDate } from "../../lib/date";

// Destaque da Home: o texto mais recente, em versão compacta — rótulo, título,
// resumo, uma linha de dados e duas chamadas. A citação e a ficha completa
// ficam na página do post. No lg: divide a primeira dobra com a coluna do
// Fabulário e do autor (ver Home).

function formatEntryNumber(number) {
  return String(number).padStart(2, "0");
}

function readLabel(category) {
  return category === "crônicas" ? "Ler a crônica" : "Ler o post";
}

export default function Hero() {
  const post = getLatestPost();

  if (!post) return null;

  const postUrl = `/posts/${post.slug}`;

  return (
    <section aria-labelledby="destaque-titulo" className="pt-5 md:pt-10">
      <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-terracota-dark">
        Destaque · entrada {formatEntryNumber(post.entryNumber)}
      </span>

      <h1
        id="destaque-titulo"
        className="mb-3 mt-2.5 font-display text-[44px] leading-[1.02] tracking-[-0.01em] text-ink md:text-[60px] lg:text-[72px]"
      >
        <Link
          to={postUrl}
          className="no-underline transition-colors duration-150 hover:text-moss-dark"
        >
          {post.title}
        </Link>
      </h1>

      <p className="text-[16.5px] leading-[1.55] text-muted lg:max-w-[52ch] lg:text-lg">
        {post.excerpt}
      </p>

      <div className="mb-4.5 mt-3.5 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.06em]">
        <time dateTime={post.date} className="text-muted">
          {formatDate(post.date)}
        </time>
        <span className="text-muted">~{post.readingTime} min de leitura</span>
        <span className="text-terracota-dark">{post.category}</span>
      </div>

      <div className="grid grid-cols-[1.4fr_1fr] gap-2.5 md:flex">
        <ButtonLink to={postUrl}>{readLabel(post.category)}</ButtonLink>
        <ButtonLink to="/posts" variant="outline">
          Ver todas
        </ButtonLink>
      </div>
    </section>
  );
}
