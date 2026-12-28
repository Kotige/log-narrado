import { FiBookOpen, FiCode, FiFilm, FiHeadphones } from "react-icons/fi";
import { LuGamepad2 } from "react-icons/lu";
import { ESTANTE_TYPES } from "../../lib/estante";
import EstanteStatus from "../EstanteStatus";

const ICONS = {
  livros: FiBookOpen,
  estudos: FiCode,
  "tv-cinema": FiFilm,
  jogos: LuGamepad2,
  "albuns-podcasts": FiHeadphones,
};

// Um item da Estante. Em cima, o ícone da categoria num quadrado, com o nome
// dela ao lado (Livros, Estudos…); embaixo, o título, a etiqueta de
// andamento, o detalhe e a nota. Celular e md: filetes claros entre os itens;
// lg: filete escuro em cima de cada um, como colunas de jornal.
// Usado dentro de EstanteList, que é quem define a grade.
export default function EstanteItem({ item, className = "" }) {
  const Icon = ICONS[item.tipo];

  return (
    <li
      className={`border-t border-sand-line py-4 last:border-b md:last:border-b-0 lg:border-t-ink lg:pb-0 lg:pt-4.5 ${className}`}
    >
      <article>
        <div className="flex items-center gap-2.5">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sand text-moss-dark">
            <Icon size={20} aria-hidden="true" />
          </span>
          <span className="font-mono text-[12.5px] uppercase tracking-[0.12em] text-moss">
            {ESTANTE_TYPES[item.tipo]}
          </span>
        </div>
        <h3 className="mt-3 font-display text-[23px] leading-[1.12] text-ink">
          {item.titulo}
        </h3>
        {item.etiqueta && (
          <div className="mt-2">
            <EstanteStatus status={item.etiqueta} />
          </div>
        )}
        {item.detalhe && (
          <span className="mt-1.5 block text-[13px] text-muted">
            {item.detalhe}
          </span>
        )}
        {item.nota &&
          item.nota.split("\n\n").map((paragraph, index) => (
            <p
              key={index}
              className="mt-1.5 text-[14.5px] leading-normal text-ink"
            >
              {paragraph}
            </p>
          ))}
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
