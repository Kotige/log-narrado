import { describe, expect, it } from "vitest";
import { planCovers } from "./covers";

const file = (name, mtimeMs = 1) => ({ name, mtimeMs });

describe("planCovers", () => {
  it("converte originais que ainda não têm versão WebP", () => {
    const { convert, upToDate } = planCovers(
      [file("b.png"), file("a.JPG"), file("c.jpeg")],
      [],
    );

    expect(convert).toEqual([
      { source: "a.JPG", target: "a.webp" },
      { source: "b.png", target: "b.webp" },
      { source: "c.jpeg", target: "c.webp" },
    ]);
    expect(upToDate).toEqual([]);
  });

  it("pula as capas já convertidas e refaz as que ficaram velhas", () => {
    const { convert, upToDate } = planCovers(
      [file("nova.png", 10), file("igual.png", 10), file("trocada.png", 20)],
      [file("igual.webp", 15), file("trocada.webp", 15)],
    );

    expect(convert.map((c) => c.target)).toEqual(["nova.webp", "trocada.webp"]);
    expect(upToDate).toEqual(["igual.webp"]);
  });

  it("ignora arquivos que não são imagem", () => {
    const { convert } = planCovers(
      [file("notas.txt"), file(".DS_Store"), file("sem-extensao")],
      [],
    );

    expect(convert).toEqual([]);
  });

  it("avisa quando dois originais gerariam o mesmo .webp", () => {
    const { convert, conflicts } = planCovers(
      [file("conto.png"), file("conto.jpg"), file("outro.png")],
      [],
    );

    expect(conflicts).toEqual([
      { target: "conto.webp", sources: ["conto.jpg", "conto.png"] },
    ]);
    expect(convert.map((c) => c.target)).toEqual(["outro.webp"]);
  });
});
