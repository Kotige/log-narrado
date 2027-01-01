// Filtros da página de crônicas (/posts): tema e texto digitado, agrupamento
// por ano e os trechos a destacar. Tudo puro, sem React, para testar à parte.
// A comparação ignora acentos e maiúsculas, como a busca do site.
import { normalizeText } from "./text";

// As palavras do que foi digitado, já normalizadas. Vazio = sem filtro.
function queryWords(query) {
  const normalized = normalizeText(query);
  return normalized ? normalized.split(" ") : [];
}

function sameTag(a, b) {
  return normalizeText(a) === normalizeText(b);
}

// Os posts com o tema `tag` (se houver) e com todas as palavras de `query`
// no título, no resumo ou nos temas, em qualquer ordem. A ordem da lista é
// mantida (do mais recente para o mais antigo).
export function filterPosts(posts, { tag = "", query = "" } = {}) {
  const words = queryWords(query);

  return posts.filter((post) => {
    if (tag && !post.tags.some((postTag) => sameTag(postTag, tag))) {
      return false;
    }
    if (words.length === 0) return true;

    const haystack = normalizeText(
      [post.title, post.excerpt, ...post.tags].join(" "),
    );
    return words.every((word) => haystack.includes(word));
  });
}

// [{ year, posts }] na ordem em que os anos aparecem na lista.
export function groupPostsByYear(posts) {
  const groups = [];

  posts.forEach((post) => {
    const year = post.date.slice(0, 4);
    const last = groups.at(-1);
    if (last?.year === year) last.posts.push(post);
    else groups.push({ year, posts: [post] });
  });

  return groups;
}

// Cada tema com o número de posts em que aparece, do mais usado para o menos
// usado; empates em ordem alfabética.
export function countTags(posts) {
  const counts = new Map();

  posts.forEach((post) => {
    post.tags.forEach((tag) => counts.set(tag, (counts.get(tag) ?? 0) + 1));
  });

  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "pt"));
}

// O tema como está escrito nos posts, para exibir: "fisica" na URL vira
// "física". Se nenhum post usa o tema, devolve o que veio.
export function findTagLabel(posts, tag) {
  for (const post of posts) {
    const found = post.tags.find((postTag) => sameTag(postTag, tag));
    if (found) return found;
  }
  return tag;
}

// Uma letra comparável: sem acento e minúscula. Hífen e sublinhado valem
// espaço, como em normalizeText.
function foldChar(char) {
  const folded = char
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return /^[-_\s]$/.test(folded) ? " " : folded;
}

// Divide `text` em trechos [{ text, match }], marcando onde aparece alguma
// palavra de `query` — "fisica" destaca "Física". Os trechos, juntos, dão o
// texto original.
export function highlightParts(text, query) {
  const words = queryWords(query);
  if (!text || words.length === 0) return [{ text, match: false }];

  // Texto comparável, com a posição de cada letra no texto original. Uma
  // letra pode virar mais de uma (raro), então o mapa guarda a origem.
  let folded = "";
  const origin = [];
  [...text].forEach((char, index) => {
    for (const piece of foldChar(char)) {
      folded += piece;
      origin.push(index);
    }
  });
  const chars = [...text];

  const marked = new Array(chars.length).fill(false);
  words.forEach((word) => {
    let from = folded.indexOf(word);
    while (from !== -1) {
      for (let i = from; i < from + word.length; i++) marked[origin[i]] = true;
      from = folded.indexOf(word, from + word.length);
    }
  });

  const parts = [];
  chars.forEach((char, index) => {
    const last = parts.at(-1);
    if (last && last.match === marked[index]) last.text += char;
    else parts.push({ text: char, match: marked[index] });
  });
  return parts;
}

// Endereço da lista de crônicas filtrada por um tema.
export function tagPath(tag) {
  return `/posts?tag=${encodeURIComponent(tag)}`;
}

// Os posts mais parecidos com `post`: os que têm mais temas em comum com ele,
// no máximo `limit`. Empates ficam na ordem da lista (do mais recente para o
// mais antigo). Posts sem nenhum tema em comum não entram.
export function relatedPosts(posts, post, limit = 3) {
  return posts
    .filter((other) => other.slug !== post.slug)
    .map((other) => ({
      other,
      shared: other.tags.filter((tag) =>
        post.tags.some((postTag) => sameTag(postTag, tag)),
      ).length,
    }))
    .filter(({ shared }) => shared > 0)
    .sort((a, b) => b.shared - a.shared)
    .slice(0, limit)
    .map(({ other }) => other);
}
