import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiChevronDown } from "react-icons/fi";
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

// Um mês da Estante que abre e fecha. A linha inteira (seta, nome e contagem)
// é o botão; a seta aponta para baixo com o mês fechado e gira para cima
// aberto. O conteúdo cresce e encolhe animando a altura da linha de uma grade
// (0fr ↔ 1fr), que funciona em todos os navegadores, ao contrário de animar o
// <details>. Fechado, o conteúdo fica `inert`: fora do Tab e do leitor de tela.
// Com movimento reduzido, a regra global do index.css zera as transições.
function MonthPanel({ month, open, onToggle }) {
  const panelId = `${month.mes}-conteudo`;

  return (
    <section
      id={month.mes}
      aria-labelledby={`${month.mes}-titulo`}
      className="mt-5 scroll-mt-24 border-t border-ink first:mt-10"
    >
      <h2 id={`${month.mes}-titulo`}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex min-h-11 w-full cursor-pointer items-center gap-3 py-4 text-left"
        >
          <FiChevronDown
            size={22}
            aria-hidden="true"
            className={`shrink-0 text-moss transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`}
          />
          <span className="flex-1 font-display text-[28px] leading-tight text-ink transition-soft group-hover:text-moss-dark md:text-[32px]">
            {capitalize(month.name)}
            {month.year && <em className="text-muted"> de {month.year}</em>}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            {itemCount(month)}
          </span>
        </button>
      </h2>
      <div
        id={panelId}
        inert={!open}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
      >
        <div className="overflow-hidden">
          {month.intro && (
            <p className="mb-4 max-w-[60ch] text-[15px] leading-normal text-muted">
              {month.intro}
            </p>
          )}
          <div className="pb-6">
            <MonthCategories month={month} />
          </div>
        </div>
      </div>
    </section>
  );
}

// Página da Estante: um bloco por mês, do mais recente ao mais antigo. O mês
// atual começa aberto e os anteriores fechados, para a página não virar um
// rolo comprido quando os meses se acumularem. Cada mês tem o id "AAAA-MM",
// que a busca usa como âncora.
export default function Estante() {
  useDocumentMeta({ title: "Estante", description: DESCRIPTION });
  const { hash } = useLocation();
  const [openMonths, setOpenMonths] = useState(
    () => new Set(estante[0] ? [estante[0].mes] : []),
  );

  const toggle = (mes) =>
    setOpenMonths((previous) => {
      const next = new Set(previous);
      if (next.has(mes)) next.delete(mes);
      else next.add(mes);
      return next;
    });

  // Vindo da busca (/estante#2026-11): abre o mês, se estiver fechado, e rola
  // até ele. Espera um quadro para não brigar com o ScrollToTop nem com a
  // busca que acabou de fechar.
  useEffect(() => {
    if (!hash) return;
    const mes = decodeURIComponent(hash.slice(1));
    const frame = requestAnimationFrame(() => {
      setOpenMonths((previous) => new Set(previous).add(mes));
      document.getElementById(mes)?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash]);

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

      {estante.length === 0 ? (
        <p className="mt-8 text-sm text-muted">
          A primeira estante ainda está sendo montada. Volte em breve.
        </p>
      ) : (
        <div className="border-b border-ink">
          {estante.map((month) => (
            <MonthPanel
              key={month.mes}
              month={month}
              open={openMonths.has(month.mes)}
              onToggle={() => toggle(month.mes)}
            />
          ))}
        </div>
      )}
    </Layout>
  );
}
