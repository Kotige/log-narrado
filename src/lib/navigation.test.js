import { describe, expect, it } from "vitest";
import { backLink, isActivePath } from "./navigation";

describe("isActivePath", () => {
  it("marca a Home só na própria Home", () => {
    expect(isActivePath("/", "/")).toBe(true);
    expect(isActivePath("/posts", "/")).toBe(false);
  });

  it("marca a seção também nas páginas de dentro dela", () => {
    expect(isActivePath("/posts", "/posts")).toBe(true);
    expect(isActivePath("/posts/meu-texto", "/posts")).toBe(true);
    expect(isActivePath("/fabulario/serie/conto", "/fabulario")).toBe(true);
  });

  it("não confunde endereços que só começam igual", () => {
    expect(isActivePath("/postscript", "/posts")).toBe(false);
    expect(isActivePath("/projetos", "/posts")).toBe(false);
  });
});

describe("backLink", () => {
  it("volta para Crônicas de um post ou da lista filtrada", () => {
    const cronicas = { label: "Crônicas", to: "/posts" };
    expect(backLink("/posts/meu-texto")).toEqual(cronicas);
    expect(backLink("/posts", "?tag=f%C3%ADsica")).toEqual(cronicas);
  });

  it("volta para o Fabulário de uma série ou conto avulso", () => {
    expect(backLink("/fabulario/os-irmaos")).toEqual({
      label: "Fabulário",
      to: "/fabulario",
    });
  });

  it("volta para a série de um conto dela", () => {
    expect(backLink("/fabulario/elisa/agosto")).toEqual({
      label: "Série",
      to: "/fabulario/elisa",
    });
  });

  it("não mostra caminho de volta nas páginas principais", () => {
    expect(backLink("/")).toBeNull();
    expect(backLink("/posts")).toBeNull();
    expect(backLink("/posts", "?q=luz")).toBeNull();
    expect(backLink("/fabulario")).toBeNull();
    expect(backLink("/autor")).toBeNull();
  });
});
