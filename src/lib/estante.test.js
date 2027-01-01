import { describe, expect, it } from "vitest";
import {
  buildEstante,
  groupByCategory,
  latestByCategory,
  monthFromPath,
  monthLabel,
  parseAvailability,
  parseEstanteMonth,
  parseStatus,
  parseType,
} from "./estante.js";

const item = (tipo, titulo = tipo) => ({
  tipo,
  titulo,
  detalhe: "",
  nota: "",
});

describe("parseAvailability", () => {
  it("lê um link no formato do Markdown", () => {
    expect(parseAvailability("[Max](https://www.max.com/cosmos)")).toEqual({
      label: "Max",
      url: "https://www.max.com/cosmos",
    });
  });

  it("usa o nome do site quando vem só o endereço", () => {
    expect(parseAvailability("https://www.max.com/cosmos")).toEqual({
      label: "max.com",
      url: "https://www.max.com/cosmos",
    });
  });

  it("ignora endereços que não são http ou https", () => {
    expect(parseAvailability("[Clique](javascript:alert(1))")).toBeNull();
    expect(parseAvailability("Max")).toBeNull();
  });

  it("devolve null sem o campo", () => {
    expect(parseAvailability(undefined)).toBeNull();
    expect(parseAvailability("")).toBeNull();
  });

  it("é lido dentro de um item do mês", () => {
    const month = parseEstanteMonth(
      "## Cosmos\ntipo: tv-cinema\ndisponivel: [Max](https://max.com/c)\n",
      "/src/content/estante/2027/01.md",
    );
    expect(month.itens[0].disponivel).toEqual({
      label: "Max",
      url: "https://max.com/c",
    });
  });
});

describe("parseStatus", () => {
  it("aceita a etiqueta com ou sem acento, maiúsculas e hífen", () => {
    expect(parseStatus("concluido")).toBe("concluido");
    expect(parseStatus("Concluído")).toBe("concluido");
    expect(parseStatus("Em andamento")).toBe("em-andamento");
    expect(parseStatus("EM-ANDAMENTO")).toBe("em-andamento");
    expect(parseStatus(" abandonado ")).toBe("abandonado");
  });

  it("deixa vazio um valor desconhecido ou ausente", () => {
    expect(parseStatus("pausado")).toBe("");
    expect(parseStatus("")).toBe("");
    expect(parseStatus(undefined)).toBe("");
  });
});

describe("monthLabel", () => {
  it("escreve o mês por extenso", () => {
    expect(monthLabel("2026-12")).toEqual({
      name: "dezembro",
      year: 2026,
      label: "dezembro de 2026",
    });
    expect(monthLabel("2027-03").label).toBe("março de 2027");
  });

  it("devolve como veio um valor fora do formato", () => {
    expect(monthLabel("dezembro").label).toBe("dezembro");
    expect(monthLabel("2026-13").label).toBe("2026-13");
  });
});

describe("buildEstante", () => {
  it("põe o mês mais recente primeiro", () => {
    const result = buildEstante([
      { mes: "2026-10", itens: [item("livros")] },
      { mes: "2026-12", itens: [item("livros")] },
      { mes: "2026-11", itens: [item("livros")] },
    ]);
    expect(result.map((m) => m.mes)).toEqual(["2026-12", "2026-11", "2026-10"]);
    expect(result[0].label).toBe("dezembro de 2026");
  });

  it("descarta itens de tipo desconhecido sem derrubar o mês", () => {
    const [month] = buildEstante([
      {
        mes: "2026-12",
        itens: [
          item("livros", "Livro"),
          item("ouvindo", "Disco"),
          item("jogos", "Jogo"),
        ],
      },
    ]);
    expect(month.itens.map((i) => i.titulo)).toEqual(["Livro", "Jogo"]);
  });

  it("padroniza a etiqueta de cada item", () => {
    const [month] = buildEstante([
      {
        mes: "2026-12",
        itens: [
          { ...item("livros", "Livro"), etiqueta: "Concluído" },
          { ...item("jogos", "Jogo"), etiqueta: "jogando" },
        ],
      },
    ]);
    expect(month.itens.map((i) => i.etiqueta)).toEqual(["concluido", ""]);
  });

  it("tira da lista um mês que ficou sem itens", () => {
    const result = buildEstante([
      { mes: "2026-12", itens: [item("ouvindo")] },
      { mes: "2026-11", itens: [item("tv-cinema")] },
      { mes: "2026-10" },
    ]);
    expect(result.map((m) => m.mes)).toEqual(["2026-11"]);
  });
});

describe("parseType", () => {
  it("aceita a chave ou o nome da categoria", () => {
    expect(parseType("tv-cinema")).toBe("tv-cinema");
    expect(parseType("TV/Cinema")).toBe("tv-cinema");
    expect(parseType("Álbuns/Podcasts")).toBe("albuns-podcasts");
    expect(parseType("Livros")).toBe("livros");
    expect(parseType("lendo")).toBe("");
  });
});

describe("monthFromPath", () => {
  it("tira o mês do caminho AAAA/MM.md", () => {
    expect(monthFromPath("/src/content/estante/2026/12.md")).toBe("2026-12");
    expect(monthFromPath("/src/content/estante/2026/dezembro.md")).toBe("");
  });
});

describe("parseEstanteMonth", () => {
  const raw = `---
intro: Uma frase do mês.
resumo:
---

## O mundo assombrado pelos demônios
tipo: livros
detalhe: Carl Sagan
etiqueta: Em andamento
data: 2026-12-05

Ceticismo e encantamento lado a lado.
Continua na mesma frase.

Segundo parágrafo.

## Cosmos
tipo: TV/Cinema
detalhe: "série documental, 1980"
etiqueta: concluído
data: 2026-12-18

Revi alguns episódios.

## Sem categoria
detalhe: nada

Fica de fora.

## Disco errado
tipo: discos

Também fica de fora.
`;

  it("lê o frontmatter, os campos e a nota de cada item", () => {
    const month = parseEstanteMonth(raw, "/src/content/estante/2026/12.md");
    expect(month.mes).toBe("2026-12");
    expect(month.intro).toBe("Uma frase do mês.");
    expect(month.resumo).toBe("");
    expect(month.itens).toHaveLength(2);
    expect(month.itens[0]).toMatchObject({
      tipo: "livros",
      titulo: "O mundo assombrado pelos demônios",
      detalhe: "Carl Sagan",
      etiqueta: "em-andamento",
      data: "2026-12-05",
      nota: "Ceticismo e encantamento lado a lado. Continua na mesma frase.\n\nSegundo parágrafo.",
    });
    expect(month.itens[1]).toMatchObject({
      tipo: "tv-cinema",
      detalhe: "série documental, 1980",
      etiqueta: "concluido",
    });
  });

  it("aceita um item sem etiqueta, sem data e sem nota", () => {
    const month = parseEstanteMonth(
      "## Outer Wilds\ntipo: jogos\n",
      "/src/content/estante/2027/01.md",
    );
    expect(month.itens).toEqual([
      {
        tipo: "jogos",
        titulo: "Outer Wilds",
        detalhe: "",
        etiqueta: "",
        disponivel: null,
        data: "",
        nota: "",
        ordem: 0,
      },
    ]);
  });

  it("ignora comentários HTML, dentro ou fora dos itens", () => {
    const month = parseEstanteMonth(
      "<!-- topo -->\n## Livro\ntipo: livros\n\nNota.\n\n<!-- fim\ncom linhas -->\n",
      "/x/2027/01.md",
    );
    expect(month.itens[0].nota).toBe("Nota.");
  });

  it("devolve um mês vazio para um arquivo sem itens", () => {
    expect(
      parseEstanteMonth("---\nintro: oi\n---\n", "/x/2027/02.md").itens,
    ).toEqual([]);
  });
});

describe("buildEstante com itens datados", () => {
  it("ordena os itens do mais novo ao mais antigo, sem data no fim", () => {
    const [month] = buildEstante([
      {
        mes: "2026-12",
        itens: [
          { ...item("livros", "A"), data: "2026-12-02", ordem: 0 },
          { ...item("jogos", "B"), data: "", ordem: 1 },
          { ...item("livros", "C"), data: "2026-12-20", ordem: 2 },
        ],
      },
    ]);
    expect(month.itens.map((i) => i.titulo)).toEqual(["C", "A", "B"]);
  });

  it("ignora um mês sem data válida", () => {
    expect(buildEstante([{ mes: "", itens: [item("livros")] }])).toEqual([]);
  });
});

describe("latestByCategory", () => {
  it("fica com o item mais novo de cada categoria, na ordem de recência", () => {
    const [month] = buildEstante([
      {
        mes: "2026-12",
        itens: [
          { ...item("livros", "Livro antigo"), data: "2026-12-01" },
          { ...item("jogos", "Jogo"), data: "2026-12-10" },
          { ...item("livros", "Livro novo"), data: "2026-12-20" },
          { ...item("estudos", "Curso"), data: "2026-12-05" },
        ],
      },
    ]);
    expect(latestByCategory(month).map((i) => i.titulo)).toEqual([
      "Livro novo",
      "Jogo",
      "Curso",
    ]);
  });

  it("devolve uma lista vazia sem mês", () => {
    expect(latestByCategory(undefined)).toEqual([]);
  });
});

describe("groupByCategory", () => {
  it("agrupa na ordem fixa das categorias e mantém a ordem dos itens", () => {
    const itens = [
      { tipo: "jogos", titulo: "J" },
      { tipo: "livros", titulo: "L2" },
      { tipo: "livros", titulo: "L1" },
    ];
    expect(groupByCategory(itens)).toEqual([
      { tipo: "livros", label: "Livros", itens: [itens[1], itens[2]] },
      { tipo: "jogos", label: "Jogos", itens: [itens[0]] },
    ]);
  });

  it("devolve uma lista vazia sem itens", () => {
    expect(groupByCategory()).toEqual([]);
  });
});
