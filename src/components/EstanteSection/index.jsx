import SectionHeading from "../SectionHeading";
import EstanteItem from "../EstanteItem";
import { latestByCategory } from "../../lib/estante";
import { ESTANTE_DESCRIPTION } from "../../data/site";

// Seção da Estante na Home: o mês mais recente, com só o item mais novo de
// cada categoria (categoria sem item no mês não aparece). A intro é a do mês
// ou, sem ela, a frase geral da Estante.
// Cada item é um card com borda, como o "Novo no Fabulário".
// - Celular: todos, em lista.
// - md: (tablet): no máximo 4, as categorias que mexeram por último, em 2 × 2.
// - lg: as cinco categorias lado a lado, uma coluna para cada. O link para a
//   Estante completa fica no título da seção.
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
      <p className="mb-4 max-w-[60ch] text-[15px] leading-normal text-muted lg:max-w-none">
        {month.intro || ESTANTE_DESCRIPTION}
      </p>
      <ul className="flex flex-col gap-3 md:grid md:grid-cols-2 md:gap-4 lg:grid-cols-5">
        {itens.map((item, index) => (
          <EstanteItem
            key={`${item.tipo}-${item.titulo}`}
            item={item}
            card
            className={index >= 4 ? "md:hidden lg:block" : ""}
          />
        ))}
      </ul>
    </section>
  );
}
