import { describe, expect, it } from "vitest";
import { isActivePath } from "./navigation";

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
