// Busca do site (SearchDialog). Tudo aqui é puro: recebe as coleções já
// montadas e devolve os resultados em grupos, prontos para exibir.
// Os temas (tags) entram na fase 4, junto com o filtro de /posts?tag=…, para
// os links de tema já levarem a uma lista filtrada.

const MAX_PER_GROUP = 6;
const RECENT_LIMIT = 3;

// Minúsculas, sem acentos e com espaços simples: "Ficção  Científica" e
// "ficcao cientifica" viram o mesmo texto. Hífens contam como espaço, para
// slugs como "ficcao-cientifica" casarem com o que o leitor digita.
export function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function minutes(readingTime) {
  return `~${readingTime} min`;
}

// Junta posts, contos e séries numa lista só, com o texto em que se procura
// (`haystack`) já normalizado. Contos de série também entram sozinhos, para
// quem lembra o título de uma parte encontrá-la direto.
export function buildSearchIndex({ posts = [], contos = [], series = [] }) {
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
];

function byNewest(a, b) {
  return b.date.localeCompare(a.date);
}

function publicItem({ id, to, title, meta }) {
  return { id, to, title, meta };
}

// Devolve [{ id, label, items: [{ id, to, title, meta }] }], sem grupos vazios.
// - Sem termo: um grupo "Mais recentes" com os textos mais novos (posts e
//   contos; a série já aparece pelo conto mais novo dela).
// - Com termo: cada palavra precisa aparecer (em qualquer ordem) no título,
//   resumo, categoria, temas, gênero ou série. Quem tem tudo no título vem
//   primeiro; o resto segue do mais recente ao mais antigo.
export function searchContent(index, term) {
  const words = normalizeText(term).split(" ").filter(Boolean);

  if (words.length === 0) {
    const recent = index
      .filter((item) => item.kind !== "serie")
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
      .slice(0, MAX_PER_GROUP)
      .map(publicItem),
  })).filter((group) => group.items.length > 0);
}
