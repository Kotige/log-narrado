import { ESTANTE } from "../data/estante.js";

// Categorias aceitas na Estante (o campo `tipo` de cada item) e seus rótulos,
// na ordem em que aparecem num mês.
export const ESTANTE_TYPES = {
  livros: "Livros",
  estudos: "Estudos",
  "tv-cinema": "TV/Cinema",
  jogos: "Jogos",
  "albuns-podcasts": "Álbuns/Podcasts",
};

const MONTH_NAMES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

// "2026-12" → { name: "dezembro", year: 2026, label: "dezembro de 2026" }.
// Um valor fora do formato volta como veio, para o mês não sumir por um erro
// de digitação.
export function monthLabel(mes) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(mes));
  const index = match ? Number(match[2]) - 1 : -1;
  if (!match || !MONTH_NAMES[index]) {
    return { name: String(mes), year: null, label: String(mes) };
  }
  const name = MONTH_NAMES[index];
  const year = Number(match[1]);
  return { name, year, label: `${name} de ${year}` };
}

// Prepara a Estante para as páginas: mais recente primeiro (o formato
// AAAA-MM ordena como texto), itens de tipo desconhecido descartados e meses
// que ficaram sem itens fora da lista.
export function buildEstante(months) {
  return [...months]
    .sort((a, b) => String(b.mes).localeCompare(String(a.mes)))
    .map((month) => ({
      ...month,
      ...monthLabel(month.mes),
      itens: (month.itens ?? []).filter((item) => item.tipo in ESTANTE_TYPES),
    }))
    .filter((month) => month.itens.length > 0);
}

export const estante = buildEstante(ESTANTE);
