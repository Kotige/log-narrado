import { describe, expect, it } from "vitest";
import {
  buildContos,
  buildFabulario,
  buildPosts,
  estimateReadingTime,
  slugify,
} from "./content";

function file(slug, frontmatter, body = "Texto.") {
  return [
    `/src/content/posts/${slug}.md`,
    `---\n${frontmatter}\n---\n\n${body}`,
  ];
}

describe("buildPosts", () => {
  const files = [
    file("b", "title: B\ndate: 2026-08-10"),
    file("a", "title: A\ndate: 2026-08-10"),
    file("novo", "title: Novo\ndate: 2026-09-01"),
    file("rascunho", "title: Rascunho\ndate: 2026-10-01\ndraft: true"),
  ];

  it("ordena do mais recente ao mais antigo, desempatando pelo slug", () => {
    expect(buildPosts(files).map((post) => post.slug)).toEqual([
      "novo",
      "a",
      "b",
    ]);
  });

  it("numera os posts em ordem cronológica", () => {
    const numbers = Object.fromEntries(
      buildPosts(files).map((post) => [post.slug, post.entryNumber]),
    );
    expect(numbers).toEqual({ b: 1, a: 2, novo: 3 });
  });

  it("esconde rascunhos, a não ser que sejam pedidos", () => {
    expect(buildPosts(files).some((post) => post.draft)).toBe(false);
    expect(buildPosts(files, { includeDrafts: true })[0].slug).toBe("rascunho");
  });

  it("ignora modelos (arquivos que começam com _)", () => {
    const slugs = buildPosts(
      [...files, file("_modelo", "title: M\ndate: 2026-12-01")],
      {
        includeDrafts: true,
      },
    ).map((post) => post.slug);
    expect(slugs).not.toContain("_modelo");
  });

  it("preenche valores padrão", () => {
    const [post] = buildPosts([file("x", "date: 2026-01-01")]);
    expect(post).toMatchObject({
      title: "Sem título",
      tags: [],
      excerpt: "",
      instagram: "",
    });
  });

  it("lê o link do Instagram entre aspas", () => {
    const [post] = buildPosts([
      file(
        "x",
        'date: 2026-01-01\ninstagram: "https://instagram.com/p/abc123/"',
      ),
    ]);
    expect(post.instagram).toBe("https://instagram.com/p/abc123/");
  });

  it("ignora um instagram que não é endereço http(s)", () => {
    const [post] = buildPosts([
      file("x", 'date: 2026-01-01\ninstagram: "javascript:alert(1)"'),
    ]);
    expect(post.instagram).toBe("");
  });
});

describe("buildContos", () => {
  it("lê série e parte de campos separados", () => {
    const [conto] = buildContos([
      file("c", "title: C\ndate: 2026-01-01\nseries: Cidadelas\npart: 2"),
    ]);
    expect(conto).toMatchObject({ series: "Cidadelas", part: "2" });
  });
});

describe("estimateReadingTime", () => {
  it("usa 200 palavras por minuto, com mínimo de 1", () => {
    expect(estimateReadingTime("uma palavra")).toBe(1);
    expect(estimateReadingTime("palavra ".repeat(1000))).toBe(5);
  });
});

describe("slugify", () => {
  it("ignora maiúsculas, acentos e pontuação", () => {
    expect(slugify("Os Escritos de Élisa Barbosa!")).toBe(
      "os-escritos-de-elisa-barbosa",
    );
    expect(slugify("  Crônicas — de Ferro ")).toBe("cronicas-de-ferro");
  });
});

describe("buildFabulario", () => {
  // `path` relativo a fabulario/: "conto" ou "serie/conto".
  function conto(path, frontmatter) {
    return [
      `/src/content/fabulario/${path}.md`,
      `---\n${frontmatter}\n---\n\nTexto.`,
    ];
  }
  function serie(slug, frontmatter) {
    return [
      `/src/content/fabulario/${slug}/index.md`,
      `---\n${frontmatter}\n---\n`,
    ];
  }

  const files = [
    conto("avulso", "title: Avulso\ndate: 2026-05-01\ngenre: terror"),
    conto(
      "cidadelas/p2",
      "title: P2\ndate: 2026-03-01\nseries: cidadelas\npart: 2",
    ),
    conto(
      "cidadelas/p1",
      "title: P1\ndate: 2026-02-01\nseries: Cidadelas\ngenre: fantasia\ncover: /capas/p1.jpg",
    ),
    conto(
      "cidadelas/p3",
      "title: P3\ndate: 2026-06-01\nseries: Cidadelas\ndraft: true",
    ),
  ];

  it("agrupa a série e ordena os contos do primeiro ao último", () => {
    const { series } = buildFabulario(files);
    expect(series).toHaveLength(1);
    expect(series[0].contos.map((c) => c.slug)).toEqual(["p1", "p2"]);
  });

  it("sem index.md, usa nome, gênero e capa do primeiro conto", () => {
    const [item] = buildFabulario(files).series;
    expect(item).toMatchObject({
      slug: "cidadelas",
      title: "Cidadelas",
      genre: "fantasia",
      cover: "/capas/p1.jpg",
      date: "2026-03-01",
    });
  });

  it("usa os dados do index.md e a grafia dele nos contos", () => {
    const { series, contos } = buildFabulario([
      ...files,
      serie(
        "cidadelas",
        "title: Cidadelas\nexcerpt: Resumo.\ncover: /capas/serie.jpg\ngenre: terror",
      ),
    ]);
    expect(series).toHaveLength(1);
    expect(series[0]).toMatchObject({
      excerpt: "Resumo.",
      cover: "/capas/serie.jpg",
      genre: "terror",
    });
    expect(contos.find((c) => c.slug === "p2")).toMatchObject({
      series: "Cidadelas",
      seriesSlug: "cidadelas",
    });
    expect(contos.some((c) => c.slug === "index")).toBe(false);
  });

  it("conto sem `series` dentro de uma pasta pertence àquela série", () => {
    const { contos } = buildFabulario([
      serie("cidadelas", "title: Cidadelas"),
      conto("cidadelas/solto", "title: Solto\ndate: 2026-01-01"),
    ]);
    expect(contos[0]).toMatchObject({
      series: "Cidadelas",
      seriesSlug: "cidadelas",
    });
  });

  // getLatestConto (lib/fabularioSummary.js) pega o primeiro desta lista: o conto mais
  // novo, seja avulso ou parte de uma série.
  it("lista contos avulsos e de série juntos, do mais novo ao mais antigo", () => {
    const { contos } = buildFabulario([
      ...files,
      conto(
        "cidadelas/p4",
        "title: P4\ndate: 2026-07-01\nseries: Cidadelas\npart: 4",
      ),
    ]);
    // P3 é rascunho e fica de fora; P4, de série, é mais novo que o avulso.
    expect(contos.map((c) => c.slug)).toEqual(["p4", "avulso", "p2", "p1"]);
  });

  it("monta os endereços de séries, contos de série e contos avulsos", () => {
    const { contos, series } = buildFabulario(files);
    expect(series[0].path).toBe("/fabulario/cidadelas");
    expect(contos.find((c) => c.slug === "p1").path).toBe(
      "/fabulario/cidadelas/p1",
    );
    expect(contos.find((c) => c.slug === "avulso").path).toBe(
      "/fabulario/avulso",
    );
  });

  it("diferencia contos com o mesmo nome de arquivo em séries diferentes", () => {
    const { contos } = buildFabulario([
      conto("a/inicio", "title: A\ndate: 2026-01-01\nseries: A"),
      conto("b/inicio", "title: B\ndate: 2026-01-02\nseries: B"),
    ]);
    expect(contos.map((c) => c.id).sort()).toEqual(["a/inicio", "b/inicio"]);
  });

  it("aponta conto avulso com o mesmo slug de uma série", () => {
    const { conflicts } = buildFabulario([
      ...files,
      conto("cidadelas", "title: X\ndate: 2026-01-01"),
    ]);
    expect(conflicts).toEqual(["cidadelas"]);
  });

  it("lista contos avulsos e séries no índice, do mais recente ao mais antigo", () => {
    const { entries } = buildFabulario(files, { includeDrafts: true });
    expect(entries.map((e) => [e.kind, e.slug])).toEqual([
      ["series", "cidadelas"],
      ["conto", "avulso"],
    ]);
  });

  it("esconde séries sem contos publicados", () => {
    const { series } = buildFabulario([
      serie("outra", "title: Outra"),
      conto(
        "outra/r",
        "title: R\ndate: 2026-01-01\nseries: Outra\ndraft: true",
      ),
    ]);
    expect(series).toEqual([]);
  });
});
