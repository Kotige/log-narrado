import { describe, expect, it } from "vitest";
import { planSeriesSync, setSeriesLine } from "./seriesSync";

// Caminhos relativos a src/content/fabulario/.
function conto(path, frontmatter, body = "Texto com series: no meio.") {
  return [`${path}.md`, `---\n${frontmatter}\n---\n\n${body}\n`];
}

function serie(slug, title) {
  return [`${slug}/index.md`, `---\ntitle: ${title}\n---\n`];
}

describe("planSeriesSync", () => {
  it("cria a pasta da série e move os contos para ela", () => {
    const { create, move } = planSeriesSync([
      conto(
        "b",
        "title: B\ndate: 2026-02-01\nseries: cidadelas\ngenre: terror",
      ),
      conto(
        "a",
        "title: A\ndate: 2026-01-01\nseries: Cidadelas\ngenre: fantasia",
      ),
    ]);

    expect(create).toHaveLength(1);
    expect(create[0].path).toBe("cidadelas/index.md");
    expect(create[0].raw).toContain("title: Cidadelas\n");
    expect(create[0].raw).toContain("genre: fantasia\n");

    expect(move.map(({ from, to }) => [from, to])).toEqual([
      ["a.md", "cidadelas/a.md"],
      ["b.md", "cidadelas/b.md"],
    ]);
    // A grafia é corrigida no mesmo passo em que o conto é movido.
    expect(move[1].raw).toContain("series: Cidadelas\n");
  });

  it("corrige a grafia dos contos que já estão na pasta", () => {
    const { create, rewrite, move } = planSeriesSync([
      serie("cidadelas", "Cidadelas"),
      conto("cidadelas/a", "title: A\ndate: 2026-01-01\nseries: Cidadelas"),
      conto("cidadelas/b", "title: B\ndate: 2026-02-01\nseries: CIDADELAS"),
    ]);
    expect(create).toEqual([]);
    expect(move).toEqual([]);
    expect(rewrite).toHaveLength(1);
    expect(rewrite[0]).toMatchObject({
      path: "cidadelas/b.md",
      from: "CIDADELAS",
      to: "Cidadelas",
    });
    expect(rewrite[0].raw).toBe(
      "---\ntitle: B\ndate: 2026-02-01\nseries: Cidadelas\n---\n\nTexto com series: no meio.\n",
    );
  });

  it("preenche `series` de um conto criado direto na pasta", () => {
    const { rewrite } = planSeriesSync([
      serie("cidadelas", "Cidadelas"),
      conto("cidadelas/novo", "title: Novo\ndate: 2026-01-01"),
    ]);
    expect(rewrite[0].raw).toBe(
      "---\ntitle: Novo\ndate: 2026-01-01\nseries: Cidadelas\n---\n\nTexto com series: no meio.\n",
    );
  });

  it("move um conto que trocou de série", () => {
    const { move } = planSeriesSync([
      serie("a", "A"),
      serie("b", "B"),
      conto("a/x", "title: X\ndate: 2026-01-01\nseries: B"),
    ]);
    expect(move.map(({ from, to }) => [from, to])).toEqual([
      ["a/x.md", "b/x.md"],
    ]);
  });

  it("não move por cima de um arquivo que já existe", () => {
    const { move, warnings } = planSeriesSync([
      serie("cidadelas", "Cidadelas"),
      conto("cidadelas/a", "title: A\ndate: 2026-01-01\nseries: Cidadelas"),
      conto("a", "title: Outro A\ndate: 2026-02-01\nseries: Cidadelas"),
    ]);
    expect(move).toEqual([]);
    expect(warnings).toHaveLength(1);
  });

  it("não mexe em contos avulsos nem em modelos", () => {
    const plan = planSeriesSync([
      conto("a", "title: A\ndate: 2026-01-01\nseries:"),
      conto("_modelo", "title: M\ndate: 2026-01-01\nseries: Modelo"),
    ]);
    expect(plan).toEqual({ create: [], rewrite: [], move: [], warnings: [] });
  });

  it("avisa, sem reescrever, quando o título não bate com a pasta", () => {
    const { rewrite, warnings } = planSeriesSync([
      serie("cidadelas", "Torres"),
      conto("cidadelas/a", "title: A\ndate: 2026-01-01\nseries: Cidadelas"),
    ]);
    expect(rewrite).toEqual([]);
    expect(warnings).toHaveLength(1);
  });

  it("avisa quando um conto avulso tem o slug de uma série", () => {
    const { warnings } = planSeriesSync([
      serie("cidadelas", "Cidadelas"),
      conto("cidadelas", "title: X\ndate: 2026-01-01"),
    ]);
    expect(warnings).toHaveLength(1);
  });
});

describe("setSeriesLine", () => {
  it("só altera a linha series do frontmatter", () => {
    const raw = "---\nseries: x\n---\nseries: x no corpo\n";
    expect(setSeriesLine(raw, "Y")).toBe(
      "---\nseries: Y\n---\nseries: x no corpo\n",
    );
  });
});
