import { describe, expect, it } from "vitest";
import { pickNow, pickStart } from "./aboutPicks.js";

const entries = [{ title: "Série nova" }, { title: "Conto anterior" }];

describe("pickNow", () => {
  it("escolhe a entrada mais recente e o item mais novo de cada categoria", () => {
    const month = {
      itens: [
        { tipo: "jogos", titulo: "Jogo" },
        { tipo: "estudos", titulo: "Curso novo" },
        { tipo: "livros", titulo: "Livro" },
        { tipo: "estudos", titulo: "Curso antigo" },
      ],
    };
    const now = pickNow({ entries, month });
    expect(now.writing.title).toBe("Série nova");
    expect(now.studying.titulo).toBe("Curso novo");
    expect(now.reading.titulo).toBe("Livro");
  });

  it("devolve null para categoria sem item no mês", () => {
    const month = { itens: [{ tipo: "livros", titulo: "Livro" }] };
    expect(pickNow({ entries, month }).studying).toBeNull();
  });

  it("aceita Fabulário e Estante vazios", () => {
    expect(pickNow({ entries: [], month: undefined })).toEqual({
      writing: null,
      studying: null,
      reading: null,
    });
  });
});

describe("pickStart", () => {
  it("não repete a entrada que já está em Escrevendo", () => {
    const start = pickStart({ posts: [{ title: "Crônica" }], entries });
    expect(start.post.title).toBe("Crônica");
    expect(start.entry.title).toBe("Conto anterior");
  });

  it("devolve null quando não há o que mostrar", () => {
    expect(pickStart({ posts: [], entries: [entries[0]] })).toEqual({
      post: null,
      entry: null,
    });
  });
});
