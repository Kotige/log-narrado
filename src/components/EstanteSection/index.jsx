import SectionHeading from "../SectionHeading";
import { EstanteList } from "../EstanteItem";

// Seção da Estante na Home: o mês mais recente, com a intro e os itens.
// O link leva a /estante; o texto muda quando já existem meses anteriores.
export default function EstanteSection({ month, number, hasPrevious }) {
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
      {month.intro && (
        <p className="mb-4 max-w-[60ch] text-[15px] leading-normal text-muted">
          {month.intro}
        </p>
      )}
      <EstanteList itens={month.itens} />
    </section>
  );
}
