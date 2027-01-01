import { Link } from "react-router-dom";
import SectionHeading from "../SectionHeading";

// "Por onde começar", na página Sobre: portas de entrada para o blog, com o
// filete escuro em cima, como as crônicas da Home.
// `items`: [{ to, label, title, text }].
export default function AuthorStart({ number, items }) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby="por-onde-comecar" className="mt-12 md:mt-16">
      <SectionHeading
        id="por-onde-comecar"
        number={number}
        title="Por onde começar"
      />
      <ul className="grid gap-3 md:grid-cols-3 md:gap-7">
        {items.map(({ to, label, title, text }) => (
          <li key={to}>
            <Link
              to={to}
              className="group block h-full border-t border-ink pb-1 pt-4.5 no-underline"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                {label}
              </span>
              <h3 className="my-1.25 text-[25px] leading-[1.1] text-ink transition-soft group-hover:text-moss-dark">
                {title}
              </h3>
              <p className="text-[14.5px] leading-[1.45] text-muted">{text}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
