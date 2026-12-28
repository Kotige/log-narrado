import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import SectionHeading from "../SectionHeading";
import EstanteItem from "../EstanteItem";
import { latestByCategory } from "../../lib/estante";
import { ESTANTE_DESCRIPTION } from "../../data/site";

// Seção da Estante na Home: o mês mais recente, com só o item mais novo de
// cada categoria (categoria sem item no mês não aparece). A intro é a do mês
// ou, sem ela, a frase geral da Estante.
// - Celular: todos, em lista.
// - md: (tablet): no máximo 4, as categorias que mexeram por último, em 2 × 2.
// - lg: 3 colunas; a casa seguinte aos itens leva o link para a Estante
//   completa (é o lugar reservado para o resumo do fim do mês).
export default function EstanteSection({ month, number, hasPrevious }) {
  const itens = latestByCategory(month);

  return (
    <section aria-labelledby="estante-titulo" className="mb-12 md:mb-16">
      <SectionHeading
        id="estante-titulo"
        number={number}
        title={
          <>
            Estante <em className="text-muted">· {month.name}</em>
          </>
        }
        linkTo="/estante"
        linkLabel={hasPrevious ? "Estantes anteriores" : "Abrir a estante"}
      />
      <p className="mb-4 max-w-[60ch] text-[15px] leading-normal text-muted">
        {month.intro || ESTANTE_DESCRIPTION}
      </p>
      <ul className="border-b border-sand-line md:grid md:grid-cols-2 md:gap-x-7 md:border-b-0 lg:grid-cols-3 lg:gap-6">
        {itens.map((item, index) => (
          <EstanteItem
            key={`${item.tipo}-${item.titulo}`}
            item={item}
            className={index >= 4 ? "md:hidden lg:block" : ""}
          />
        ))}
        <li className="hidden lg:flex lg:items-start lg:border-t lg:border-ink lg:pt-4.5">
          <Link
            to="/estante"
            className="group flex min-h-11 items-center gap-2 text-sm font-semibold text-moss no-underline transition-soft hover:text-moss-dark"
          >
            Ver a estante completa
            <FiArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        </li>
      </ul>
    </section>
  );
}
