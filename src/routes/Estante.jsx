import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Layout from "../components/Layout";
import Breadcrumbs from "../components/Breadcrumbs";
import { EstanteList } from "../components/EstanteItem";
import EstanteTypeIcon from "../components/EstanteTypeIcon";
import useDocumentMeta from "../hooks/useDocumentMeta";
import { estante, groupByCategory } from "../lib/estante";
import { ESTANTE_DESCRIPTION as DESCRIPTION } from "../data/site";

const itemCount = (month) =>
  `${month.itens.length} ${month.itens.length === 1 ? "item" : "itens"}`;

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// Os itens de um mês separados por categoria: o título da categoria com o
// ícone e a contagem, e embaixo a grade só com os itens dela. O mês é
// atualizado aos poucos, então cada categoria pode ter vários itens.
function MonthCategories({ month }) {
  return groupByCategory(month.itens).map((group) => {
    return (
      <section
        key={group.tipo}
        aria-labelledby={`${month.mes}-${group.tipo}`}
        className="mt-8 first:mt-2"
      >
        <h3
          id={`${month.mes}-${group.tipo}`}
          className="mb-2 flex items-center gap-2.5 md:mb-4"
        >
          <EstanteTypeIcon tipo={group.tipo} />
          <span className="font-mono text-[13px] uppercase tracking-[0.12em] text-moss">
            {group.label}
          </span>
          <span className="font-mono text-[11px] text-muted">
            {group.itens.length}
          </span>
        </h3>
        <EstanteList itens={group.itens} showType={false} as="h4" />
      </section>
    );
  });
}

// Página da Estante: o mês mais recente aberto, separado por categoria, e,
// embaixo, os anteriores recolhidos em <details>, para a página não virar um
// rolo comprido. Cada mês tem o id "AAAA-MM", que a busca usa como âncora.
export default function Estante() {
  useDocumentMeta({ title: "Estante", description: DESCRIPTION });
  const { hash } = useLocation();

  // Vindo da busca (/estante#2026-11): abre o mês, se estiver recolhido, e
  // rola até ele. Espera um quadro para não brigar com o ScrollToTop nem com
  // a busca que acabou de fechar.
  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (!target) return;
      if (target.tagName === "DETAILS") target.open = true;
      target.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  const [current, ...previous] = estante;

  return (
    <Layout className="mx-auto w-full max-w-280 px-5 pb-14 pt-8 md:px-8 md:pb-18 md:pt-14 lg:px-6">
      <Breadcrumbs
        items={[{ label: "Início", to: "/" }, { label: "Estante" }]}
        className="mb-4"
      />
      <h1 className="font-display text-[46px] leading-none text-ink md:text-[60px]">
        Estante
      </h1>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
        {DESCRIPTION}
      </p>

      {!current ? (
        <p className="mt-8 text-sm text-muted">
          A primeira estante ainda está sendo montada. Volte em breve.
        </p>
      ) : (
        <>
          <section
            id={current.mes}
            aria-labelledby="estante-mes-atual"
            className="mt-10 scroll-mt-24"
          >
            <div className="mb-1 flex items-baseline justify-between gap-4 pb-3 md:mb-6 md:border-b md:border-sand-line">
              <h2
                id="estante-mes-atual"
                className="font-display text-[32px] leading-none text-ink"
              >
                {capitalize(current.name)}
                {current.year && (
                  <em className="text-muted"> de {current.year}</em>
                )}
              </h2>
              <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                {itemCount(current)}
              </span>
            </div>
            {current.intro && (
              <p className="mb-4 max-w-[60ch] text-[15px] leading-normal text-muted">
                {current.intro}
              </p>
            )}
            <MonthCategories month={current} />
          </section>

          {previous.length > 0 && (
            <section aria-labelledby="estantes-anteriores" className="mt-14">
              <h2 id="estantes-anteriores" className="sr-only">
                Estantes anteriores
              </h2>
              {previous.map((month) => (
                <details
                  key={month.mes}
                  id={month.mes}
                  className="group mt-5 scroll-mt-24 border-t border-ink"
                >
                  <summary className="flex min-h-11 cursor-pointer list-none items-baseline justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-[26px] leading-tight text-ink">
                      {capitalize(month.label)}
                    </span>
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                        {itemCount(month)}
                      </span>
                      <span
                        aria-hidden="true"
                        className="w-4 text-center text-[22px] leading-none text-moss"
                      >
                        <span className="group-open:hidden">+</span>
                        <span className="hidden group-open:inline">−</span>
                      </span>
                    </span>
                  </summary>
                  {month.intro && (
                    <p className="mb-4 max-w-[60ch] text-[15px] leading-normal text-muted">
                      {month.intro}
                    </p>
                  )}
                  <MonthCategories month={month} />
                </details>
              ))}
            </section>
          )}
        </>
      )}
    </Layout>
  );
}
