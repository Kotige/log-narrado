import { describe, expect, it } from "vitest";
import {
  countTags,
  filterPosts,
  findTagLabel,
  groupPostsByYear,
  highlightParts,
  relatedPosts,
  tagPath,
} from "./postFilters";

function post(slug, extra = {}) {
  return {
    slug,
    title: slug,
    date: "2026-01-01",
    excerpt: "",
    tags: [],
    ...extra,
  };
}

const POSTS = [
  post("espelhos", {
    title: "Espelhos e um pai curioso",
    date: "2026-12-20",
    excerpt: "A lembrança mais antiga.",
    tags: ["física", "óptica", "memória"],
  }),
  post("relatividade", {
    title: "Relatividade e cachorros",
    date: "2026-11-03",
    excerpt: "O raio cósmico mais energético.",
    tags: ["física", "cachorros"],
  }),
  post("toth", {
    title: "Toth e a escrita",
    date: "2025-06-01",
    excerpt: "Sobre a invenção da escrita.",
    tags: ["memória", "mitologia"],
  }),
];

const slugs = (posts) => posts.map((item) => item.slug);

describe("filterPosts", () => {
  it("sem filtros, devolve a lista inteira na mesma ordem", () => {
    expect(slugs(filterPosts(POSTS))).toEqual([
      "espelhos",
      "relatividade",
      "toth",
    ]);
  });

  it("filtra por tema ignorando acentos e maiúsculas", () => {
    expect(slugs(filterPosts(POSTS, { tag: "Fisica" }))).toEqual([
      "espelhos",
      "relatividade",
    ]);
  });

  it("procura todas as palavras no título, no resumo e nos temas", () => {
    expect(slugs(filterPosts(POSTS, { query: "escrita" }))).toEqual(["toth"]);
    expect(slugs(filterPosts(POSTS, { query: "memoria lembranca" }))).toEqual([
      "espelhos",
    ]);
    expect(filterPosts(POSTS, { query: "marte" })).toEqual([]);
  });

  it("combina tema e texto digitado", () => {
    expect(
      slugs(filterPosts(POSTS, { tag: "memória", query: "escrita" })),
    ).toEqual(["toth"]);
    expect(filterPosts(POSTS, { tag: "física", query: "escrita" })).toEqual([]);
  });
});

describe("groupPostsByYear", () => {
  it("agrupa por ano mantendo a ordem", () => {
    expect(
      groupPostsByYear(POSTS).map(({ year, posts }) => [year, slugs(posts)]),
    ).toEqual([
      ["2026", ["espelhos", "relatividade"]],
      ["2025", ["toth"]],
    ]);
  });

  it("lista vazia não tem grupos", () => {
    expect(groupPostsByYear([])).toEqual([]);
  });
});

describe("countTags", () => {
  it("conta os temas, do mais usado para o menos usado", () => {
    expect(countTags(POSTS)).toEqual([
      { tag: "física", count: 2 },
      { tag: "memória", count: 2 },
      { tag: "cachorros", count: 1 },
      { tag: "mitologia", count: 1 },
      { tag: "óptica", count: 1 },
    ]);
  });
});

describe("findTagLabel", () => {
  it("devolve o tema como está escrito nos posts", () => {
    expect(findTagLabel(POSTS, "fisica")).toBe("física");
    expect(findTagLabel(POSTS, "inexistente")).toBe("inexistente");
  });
});

describe("highlightParts", () => {
  it("sem termo, devolve o texto inteiro sem destaque", () => {
    expect(highlightParts("Física", "")).toEqual([
      { text: "Física", match: false },
    ]);
  });

  it("destaca ignorando acentos e mantém o texto original", () => {
    expect(highlightParts("A Física da luz", "fisica")).toEqual([
      { text: "A ", match: false },
      { text: "Física", match: true },
      { text: " da luz", match: false },
    ]);
  });

  it("destaca cada palavra e todas as ocorrências", () => {
    const parts = highlightParts("luz e mais luz, sol", "sol luz");
    expect(parts.filter((part) => part.match).map((part) => part.text)).toEqual(
      ["luz", "luz", "sol"],
    );
    expect(parts.map((part) => part.text).join("")).toBe("luz e mais luz, sol");
  });
});

describe("tagPath", () => {
  it("monta o endereço da lista filtrada, com o tema codificado", () => {
    expect(tagPath("raios cósmicos")).toBe("/posts?tag=raios%20c%C3%B3smicos");
  });
});

describe("relatedPosts", () => {
  const base = post("base", { tags: ["física", "memória", "luz"] });
  const others = [
    post("um-tema", { tags: ["Física"] }),
    post("nenhum", { tags: ["culinária"] }),
    post("dois-temas", { tags: ["memória", "luz"] }),
    post("outro-um", { tags: ["luz", "cinema"] }),
  ];

  it("ordena por temas em comum e mantém a ordem da lista nos empates", () => {
    expect(slugs(relatedPosts([base, ...others], base))).toEqual([
      "dois-temas",
      "um-tema",
      "outro-um",
    ]);
  });

  it("não inclui o próprio post nem os sem tema em comum", () => {
    const related = slugs(relatedPosts([base, ...others], base, 10));
    expect(related).not.toContain("base");
    expect(related).not.toContain("nenhum");
  });

  it("respeita o limite", () => {
    expect(relatedPosts([base, ...others], base, 1)).toHaveLength(1);
  });
});
