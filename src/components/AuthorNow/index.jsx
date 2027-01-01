import { Link } from "react-router-dom";
import { FiBookOpen, FiCode, FiFeather } from "react-icons/fi";
import SectionHeading from "../SectionHeading";

// Um card: ícone num quadrado `sand`, rótulo, título e detalhe. O card inteiro
// é o link.
function NowCard({ to, icon: Icon, label, title, detail }) {
  return (
    <li>
      <Link
        to={to}
        className="grid h-full grid-cols-[40px_1fr] content-start gap-3.5 rounded-2xl border border-sand-line p-4 no-underline transition-soft hover:border-moss"
      >
        <span className="flex size-10 items-center justify-center rounded-xl bg-sand text-moss-dark">
          <Icon size={20} aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className="block font-mono text-[11px] uppercase tracking-[0.08em] text-terracota-dark">
            {label}
          </span>
          <span className="mb-1 mt-0.75 block font-display text-[22px] leading-[1.12] text-ink">
            {title}
          </span>
          {detail && (
            <span className="block text-sm leading-[1.45] text-muted">
              {detail}
            </span>
          )}
        </span>
      </Link>
    </li>
  );
}

// "Neste momento", na página Sobre: o que está sendo escrito, estudado e lido.
// `writing` é { to, title, detail }; `studying` e `reading` são itens da
// Estante. Cada um pode ser null, e aí o card não aparece.
export default function AuthorNow({
  number,
  writing,
  studying,
  reading,
  hasEstante,
}) {
  if (!writing && !studying && !reading) return null;

  return (
    <section aria-labelledby="neste-momento" className="mt-12 md:mt-16">
      <SectionHeading
        id="neste-momento"
        number={number}
        title="Neste momento"
        linkTo={hasEstante ? "/estante" : undefined}
        linkLabel="Ver a Estante"
      />
      <ul className="grid gap-3 md:grid-cols-3 md:gap-4">
        {writing && (
          <NowCard icon={FiFeather} label="Escrevendo" {...writing} />
        )}
        {studying && (
          <NowCard
            to="/estante"
            icon={FiCode}
            label="Estudando"
            title={studying.titulo}
            detail={studying.detalhe}
          />
        )}
        {reading && (
          <NowCard
            to="/estante"
            icon={FiBookOpen}
            label="Lendo"
            title={reading.titulo}
            detail={reading.detalhe}
          />
        )}
      </ul>
    </section>
  );
}
