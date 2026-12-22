import { buildFabulario } from "./content";

// Contos avulsos (fabulario/*.md) e pastas de série (fabulario/<série>/*.md).
const files = import.meta.glob(
  ["/src/content/fabulario/*.md", "/src/content/fabulario/*/*.md"],
  { query: "?raw", import: "default", eager: true },
);

const fabulario = buildFabulario(Object.entries(files), {
  includeDrafts: !import.meta.env.PROD,
});

export const contos = fabulario.contos;
export const series = fabulario.series;

// O que aparece em /fabulario: contos avulsos e séries.
export const fabularioEntries = fabulario.entries;

// O conto publicado mais recentemente, avulso ou de série — o "Novo no
// Fabulário" da Home. `contos` já vem do mais novo ao mais antigo.
export function getLatestConto() {
  return contos[0] ?? null;
}

// `seriesSlug` vazio para contos avulsos.
export function getConto(seriesSlug, slug) {
  return (
    contos.find(
      (conto) => conto.seriesSlug === seriesSlug && conto.slug === slug,
    ) ?? null
  );
}

// Conto com esse nome de arquivo em qualquer lugar do Fabulário — usado
// para corrigir endereços antigos ou com a série errada.
export function findContoBySlug(slug) {
  return contos.find((conto) => conto.slug === slug) ?? null;
}

export function getSeriesBySlug(slug) {
  return series.find((item) => item.slug === slug) ?? null;
}

// Outros contos do mesmo gênero, excluindo o atual — usado no "Mais como
// esse" ao final da leitura.
export function getRelatedContos(conto, limit = 2) {
  if (!conto) return [];

  return contos
    .filter((c) => c.id !== conto.id && c.genre === conto.genre)
    .slice(0, limit);
}

export function contosCount(count) {
  return count === 1 ? "1 conto" : `${count} contos`;
}
