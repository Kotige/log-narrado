import { describe, expect, it } from "vitest";
import { buildEstante, monthLabel, parseStatus } from "./estante.js";

const item = (tipo, titulo = tipo) => ({
  tipo,
  titulo,
  detalhe: "",
  nota: "",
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
