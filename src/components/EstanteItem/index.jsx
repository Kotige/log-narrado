import { FiBookOpen, FiCode, FiFilm, FiHeadphones } from "react-icons/fi";
import { LuGamepad2 } from "react-icons/lu";
import { ESTANTE_TYPES } from "../../lib/estante";

const ICONS = {
  livros: FiBookOpen,
  estudos: FiCode,
  "tv-cinema": FiFilm,
  jogos: LuGamepad2,
  "albuns-podcasts": FiHeadphones,
};

// Um item da Estante: ícone do tipo num quadrado, rótulo (Livros, Estudos…),
// título, detalhe e nota. Celular e md: ícone à esquerda, com filetes claros
// entre os itens; lg: ícone em cima e filete escuro, como colunas de jornal.
// Usado dentro de EstanteList, que é quem define a grade.
export default function EstanteItem({ item }) {
  const Icon = ICONS[item.tipo];

  return (
    <li className="grid grid-cols-[40px_1fr] content-start gap-3.5 border-t border-sand-line py-4 last:border-b md:last:border-b-0 lg:grid-cols-1 lg:gap-3 lg:border-t-ink lg:pb-0 lg:pt-4.5">
      <span className="flex size-10 items-center justify-center rounded-xl bg-sand text-moss-dark">
        <Icon size={20} aria-hidden="true" />
      </span>
      <article>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-moss">
          {ESTANTE_TYPES[item.tipo]}
        </span>
        <h3 className="mb-px mt-0.75 font-display text-[23px] leading-[1.12] text-ink">
          {item.titulo}
        </h3>
        {item.detalhe && (
          <span className="text-[13px] text-muted">{item.detalhe}</span>
        )}
        {item.nota && (
          <p className="mt-1.5 text-[14.5px] leading-normal text-ink">
            {item.nota}
          </p>
        )}
      </article>
    </li>
  );
}

// A grade de itens de um mês: lista no celular, 2 colunas em md: e 4 em lg:.
export function EstanteList({ itens }) {
  return (
    <ul className="md:grid md:grid-cols-2 md:gap-x-7 lg:grid-cols-4 lg:gap-6">
      {itens.map((item) => (
        <EstanteItem key={`${item.tipo}-${item.titulo}`} item={item} />
      ))}
    </ul>
  );
}
