import { FiExternalLink } from "react-icons/fi";
import EstanteTypeIcon from "../EstanteTypeIcon";
import { ESTANTE_TYPES } from "../../lib/estante";
import EstanteStatus from "../EstanteStatus";

// Um item da Estante. Em cima, o ícone da categoria num quadrado, com o nome
// dela ao lado (Livros, Estudos…); embaixo, o título, a etiqueta de
// andamento, o detalhe, a nota e, se houver, onde encontrar o conteúdo
// ("Disponível em", com link para fora do blog). Celular e md: filetes claros
// entre os itens; lg: filete escuro em cima de cada um, como colunas de jornal.
// Usado dentro de EstanteList, que é quem define a grade.
// Na página /estante, os itens já ficam sob o título da categoria: lá o
// cabeçalho com ícone some (showType={false}) e o título desce um nível (h4).
// Na Home, cada item vira um card com borda arredondada (card), como o
// "Novo no Fabulário" da coluna lateral; no desktop, o ícone e o nome da
// categoria ficam centralizados no topo do card, o ícone acima do nome.
const LINES =
  "border-t border-sand-line py-4 last:border-b md:last:border-b-0 lg:border-t-ink lg:pb-0 lg:pt-4.5";
const CARD = "rounded-2xl border border-sand-line p-4 lg:p-4.5";

export default function EstanteItem({
  item,
  className = "",
  showType = true,
  card = false,
  as: Heading = "h3",
}) {
  return (
    <li className={`${card ? CARD : LINES} ${className}`}>
      <article>
        {showType && (
          <div
            className={`mb-3 flex items-center gap-2.5 ${card ? "lg:flex-col lg:gap-2 lg:text-center" : ""}`}
          >
            <EstanteTypeIcon tipo={item.tipo} />
            <span className="font-mono text-[12.5px] uppercase tracking-[0.12em] text-moss">
              {ESTANTE_TYPES[item.tipo]}
            </span>
          </div>
        )}
        <Heading className="font-display text-[23px] leading-[1.12] text-ink">
          {item.titulo}
        </Heading>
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
        {item.disponivel && (
          <p className="mt-2 text-[13px] text-muted">
            Disponível em{" "}
            <a
              href={item.disponivel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="-my-1.5 inline-flex items-center gap-1 py-1.5 font-semibold text-moss underline decoration-moss/30 underline-offset-2 transition-soft hover:decoration-moss"
            >
              {item.disponivel.label}
              <FiExternalLink size={12} aria-hidden="true" />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </p>
        )}
      </article>
    </li>
  );
}

// A grade de itens: lista no celular, 2 colunas em md: e 4 em lg:.
export function EstanteList({ itens, showType, as }) {
  return (
    <ul className="md:grid md:grid-cols-2 md:gap-x-7 lg:grid-cols-4 lg:gap-6">
      {itens.map((item) => (
        <EstanteItem
          key={`${item.tipo}-${item.titulo}`}
          item={item}
          showType={showType}
          as={as}
        />
      ))}
    </ul>
  );
}
