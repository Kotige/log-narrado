// Busca do site (SearchDialog). Tudo aqui é puro: recebe as coleções já
// montadas e devolve os resultados em grupos, prontos para exibir.
// Os temas (tags) levam à lista de crônicas filtrada (/posts?tag=…).

import { ESTANTE_TYPES } from "./estante";
import { tagPath } from "./postFilters";
import { normalizeText } from "./text";

export { normalizeText };

const MAX_PER_GROUP = 6;
const RECENT_LIMIT = 3;

function minutes(readingTime) {
  return `~${readingTime} min`;
}

function textCount(count) {
  return count === 1 ? "1 texto" : `${count} textos`;
}

// Junta posts, contos, séries, itens da Estante e temas numa lista só, com o texto em que se
// procura (`haystack`) já normalizado. Contos de série também entram
// sozinhos, para quem lembra o título de uma parte encontrá-la direto.
// `topics`: [{ tag, count }], como em countTags (lib/postFilters.js).
// `estante`: os meses como saem de buildEstante (lib/estante.js); cada item
// leva à âncora do mês em /estante, que abre o mês se estiver recolhido.
export function buildSearchIndex({
  posts = [],
  contos = [],
  series = [],
  estante = [],
  topics = [],
}) {
  const items = [
    ...posts.map((post) => ({
      id: `post:${post.slug}`,
      kind: "post",
      group: "cronicas",
      to: `/posts/${post.slug}`,
      title: post.title,
      meta: minutes(post.readingTime),
      date: post.date,
      fields: [post.title, post.excerpt, post.category, ...post.tags],
    })),
    ...contos.map((conto) => ({
      id: `conto:${conto.id}`,
      kind: "conto",
      group: "fabulario",
      to: conto.path,
      title: conto.title,
      meta: minutes(conto.readingTime),
      date: conto.date,
      fields: [conto.title, conto.excerpt, conto.genre, conto.series],
    })),
    ...series.map((item) => ({
      id: `serie:${item.slug}`,
      kind: "serie",
      group: "fabulario",
      to: item.path,
      title: item.title,
      meta: "série",
      date: item.date,
      fields: [item.title, item.excerpt, item.genre],
    })),
    ...estante.flatMap((month) =>
      month.itens.map((item) => ({
        id: `estante:${month.mes}:${item.tipo}:${item.titulo}`,
        kind: "estante",
        group: "estante",
        to: `/estante#${month.mes}`,
        title: item.titulo,
        meta: `${ESTANTE_TYPES[item.tipo].toLowerCase()} · ${month.name}`,
        date: month.mes,
        fields: [item.titulo, item.detalhe, ESTANTE_TYPES[item.tipo]],
      })),
    ),
    ...topics.map(({ tag, count }) => ({
      id: `tema:${tag}`,
      kind: "tema",
      group: "temas",
      to: tagPath(tag),
      title: `#${tag}`,
      meta: textCount(count),
      date: "",
      count,
      fields: [tag],
    })),
  ];

  return items.map(({ fields, ...item }) => ({
    ...item,
    titleText: normalizeText(item.title),
    haystack: normalizeText(fields.filter(Boolean).join(" ")),
  }));
}

const GROUPS = [
  { id: "cronicas", label: "Crônicas" },
  { id: "fabulario", label: "Fabulário" },
  { id: "estante", label: "Estante" },
  { id: "temas", label: "Temas" },
];

function byNewest(a, b) {
  return b.date.localeCompare(a.date);
}

function publicItem({ id, to, title, meta }) {
  return { id, to, title, meta };
}

// Devolve [{ id, label, items: [{ id, to, title, meta }] }], sem grupos vazios.
// - Sem termo: um grupo "Mais recentes" com os textos mais novos (posts e
//   contos; a série já aparece pelo conto mais novo dela). Os temas mais
//   usados aparecem à parte, como chips (veja SearchDialog).
// - Com termo: cada palavra precisa aparecer (em qualquer ordem) no título,
//   resumo, categoria, temas, gênero ou série (na Estante: título, detalhe
//   ou tipo). Quem tem tudo no título vem
//   primeiro; o resto segue do mais recente ao mais antigo. Nos temas, o
//   mais usado vem primeiro.
export function searchContent(index, term) {
  const words = normalizeText(term).split(" ").filter(Boolean);

  if (words.length === 0) {
    const recent = index
      .filter((item) => item.kind === "post" || item.kind === "conto")
      .sort(byNewest)
      .slice(0, RECENT_LIMIT)
      .map(publicItem);
    return recent.length > 0
      ? [{ id: "recentes", label: "Mais recentes", items: recent }]
      : [];
  }

  const matches = index
    .filter((item) => words.every((word) => item.haystack.includes(word)))
    .map((item) => ({
      item,
      inTitle: words.every((word) => item.titleText.includes(word)),
    }))
    .sort((a, b) => b.inTitle - a.inTitle || byNewest(a.item, b.item))
    .map(({ item }) => item);

  return GROUPS.map(({ id, label }) => ({
    id,
    label,
    items: matches
      .filter((item) => item.group === id)
      .sort((a, b) => (id === "temas" ? b.count - a.count : 0))
      .slice(0, MAX_PER_GROUP)
      .map(publicItem),
  })).filter((group) => group.items.length > 0);
}
