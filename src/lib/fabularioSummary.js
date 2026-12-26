// Fabulário só com os dados, sem o texto dos contos — para a Home (o conto
// mais recente e as capas mais novas), o índice do Fabulário e a busca, que não precisam baixar
// as histórias. Os dados vêm do plugin build/contentSummary.js; as páginas de
// leitura continuam usando lib/contos.js, que tem o texto completo.
import { contos, entries, series } from "virtual:fabulario-summary";
import { genreLabel } from "../data/genres";

export { contos, entries, series };

// O conto publicado mais recentemente, avulso ou de série — o "Novo no
// Fabulário" da Home. `contos` já vem do mais novo ao mais antigo.
export function getLatestConto() {
  return contos[0] ?? null;
}

// As entradas mais recentes do índice (contos avulsos e séries).
export function getLatestEntries(limit) {
  return entries.slice(0, limit);
}

export function contosCount(count) {
  return count === 1 ? "1 conto" : `${count} contos`;
}

// A linha sobre a capa de uma entrada do índice: "Fantasia · ~12 min" ou
// "Ficção científica · Série · 3 contos".
export function entryMeta(entry) {
  const detail =
    entry.kind === "series"
      ? `Série · ${contosCount(entry.contos.length)}`
      : `~${entry.readingTime} min`;
  return `${genreLabel(entry.genre)} · ${detail}`;
}
