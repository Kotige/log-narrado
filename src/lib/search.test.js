import { describe, expect, it } from "vitest";
import { buildSearchIndex, normalizeText, searchContent } from "./search";

function post(slug, title, extra = {}) {
  return {
    slug,
    title,
    date: "2026-01-01",
    excerpt: "",
    category: "crônicas",
    tags: [],
    readingTime: 5,
    ...extra,
  };
}

function conto(slug, title, extra = {}) {
  return {
    id: slug,
    slug,
    path: `/fabulario/${slug}`,
    title,
    date: "2026-01-01",
    excerpt: "",
    genre: "terror",
    series: "",
    readingTime: 12,
    ...extra,
  };
}

const index = buildSearchIndex({
  posts: [
    post("fisica", "A física do cotidiano", {
      date: "2026-03-01",
      tags: ["ciência", "educação"],
    }),
    post("cafe", "Café e entropia", {
      date: "2026-02-01",
      excerpt: "Uma xícara, a segunda lei da termodinâmica.",
    }),
    post("notas", "Notas soltas", {
      date: "2026-04-01",
      excerpt: "Sobre física e café.",
    }),
  ],
  contos: [
    conto("irmaos", "Os Irmãos Eisenhauer", { date: "2026-02-15" }),
    conto("agosto", "24 de agosto de 1954", {
      id: "elisa/agosto",
      path: "/fabulario/elisa/agosto",
      date: "2026-03-10",
      genre: "ficcao-cientifica",
      series: "Os Escritos de Elisa Barbosa",
    }),
  ],
  series: [
    {
      slug: "elisa",
      path: "/fabulario/elisa",
      title: "Os Escritos de Elisa Barbosa",
      excerpt: "Diários encontrados num sótão.",
      genre: "ficcao-cientifica",
      date: "2026-03-10",
    },
  ],
  topics: [
    { tag: "física quântica", count: 1 },
    { tag: "física", count: 3 },
    { tag: "educação", count: 2 },
  ],
});

const titles = (groups, id) =>
  groups.find((group) => group.id === id)?.items.map((item) => item.title) ??
  [];

describe("normalizeText", () => {
  it("tira acentos, maiúsculas, hífens e espaços sobrando", () => {
    expect(normalizeText("  Ficção   Científica ")).toBe("ficcao cientifica");
    expect(normalizeText("ficcao-cientifica")).toBe("ficcao cientifica");
    expect(normalizeText(undefined)).toBe("");
  });
});

describe("searchContent", () => {
  it("sem termo, mostra os textos mais recentes, sem repetir séries", () => {
    const groups = searchContent(index, "   ");

    expect(groups).toHaveLength(1);
    expect(groups[0].label).toBe("Mais recentes");
    expect(groups[0].items.map((item) => item.title)).toEqual([
      "Notas soltas",
      "24 de agosto de 1954",
      "A física do cotidiano",
    ]);
  });

  it("ignora acentos e maiúsculas no termo e no texto", () => {
    expect(titles(searchContent(index, "FISICA"), "cronicas")).toContain(
      "A física do cotidiano",
    );
    expect(titles(searchContent(index, "irmaos"), "fabulario")).toEqual([
      "Os Irmãos Eisenhauer",
    ]);
  });

  it("procura também no resumo, nos temas e no gênero", () => {
    expect(titles(searchContent(index, "termodinamica"), "cronicas")).toEqual([
      "Café e entropia",
    ]);
    expect(titles(searchContent(index, "educação"), "cronicas")).toEqual([
      "A física do cotidiano",
    ]);
    expect(
      titles(searchContent(index, "ficção científica"), "fabulario"),
    ).toEqual(["24 de agosto de 1954", "Os Escritos de Elisa Barbosa"]);
  });

  it("exige todas as palavras, em qualquer ordem", () => {
    expect(titles(searchContent(index, "cafe fisica"), "cronicas")).toEqual([
      "Notas soltas",
    ]);
    expect(searchContent(index, "café inexistente")).toEqual([]);
  });

  it("põe primeiro quem tem o termo no título", () => {
    // "Notas soltas" é mais recente, mas fala de física só no resumo.
    expect(titles(searchContent(index, "física"), "cronicas")).toEqual([
      "A física do cotidiano",
      "Notas soltas",
    ]);
  });

  it("acha a série (primeiro) e os contos dela pelo nome da série", () => {
    const groups = searchContent(index, "elisa");

    expect(groups.map((group) => group.id)).toEqual(["fabulario"]);
    expect(groups[0].items).toEqual([
      {
        id: "serie:elisa",
        to: "/fabulario/elisa",
        title: "Os Escritos de Elisa Barbosa",
        meta: "série",
      },
      {
        id: "conto:elisa/agosto",
        to: "/fabulario/elisa/agosto",
        title: "24 de agosto de 1954",
        meta: "~12 min",
      },
    ]);
  });

  it("acha temas pelo nome, do mais usado ao menos usado", () => {
    const temas = searchContent(index, "fisica").find(
      (group) => group.id === "temas",
    );

    expect(temas.label).toBe("Temas");
    expect(temas.items).toEqual([
      {
        id: "tema:física",
        to: "/posts?tag=f%C3%ADsica",
        title: "#física",
        meta: "3 textos",
      },
      {
        id: "tema:física quântica",
        to: "/posts?tag=f%C3%ADsica%20qu%C3%A2ntica",
        title: "#física quântica",
        meta: "1 texto",
      },
    ]);
  });

  it("põe os temas depois de Crônicas e Fabulário", () => {
    expect(searchContent(index, "educacao").map((group) => group.id)).toEqual([
      "cronicas",
      "temas",
    ]);
  });

  it("acha itens da Estante pelo título, detalhe ou tipo, com âncora do mês", () => {
    const withEstante = buildSearchIndex({
      posts: [post("cosmos", "Notas sobre Cosmos", { date: "2026-03-01" })],
      estante: [
        {
          mes: "2026-12",
          name: "dezembro",
          itens: [
            { tipo: "tv-cinema", titulo: "Cosmos", detalhe: "série, 1980" },
            {
              tipo: "livros",
              titulo: "Pálido ponto azul",
              detalhe: "Carl Sagan",
            },
          ],
        },
        {
          mes: "2026-11",
          name: "novembro",
          itens: [{ tipo: "jogos", titulo: "Outer Wilds", detalhe: "PC" }],
        },
      ],
    });

    expect(searchContent(withEstante, "cosmos").map((g) => g.id)).toEqual([
      "cronicas",
      "estante",
    ]);
    expect(searchContent(withEstante, "sagan")[0].items).toEqual([
      {
        id: "estante:2026-12:livros:Pálido ponto azul",
        to: "/estante#2026-12",
        title: "Pálido ponto azul",
        meta: "livros · dezembro",
      },
    ]);
    expect(searchContent(withEstante, "jogos")[0].items[0].to).toBe(
      "/estante#2026-11",
    );
  });

  it("devolve só os grupos com resultado", () => {
    expect(searchContent(index, "entropia").map((group) => group.id)).toEqual([
      "cronicas",
    ]);
  });
});
