import { describe, expect, it } from "vitest";
import { nextHidden } from "./hideOnScroll";

describe("nextHidden", () => {
  it("mostra sempre perto do topo", () => {
    expect(nextHidden({ y: 40, lastY: 10, hidden: true })).toBe(false);
  });

  it("esconde ao rolar para baixo e mostra ao rolar para cima", () => {
    expect(nextHidden({ y: 300, lastY: 280, hidden: false })).toBe(true);
    expect(nextHidden({ y: 280, lastY: 300, hidden: true })).toBe(false);
  });

  it("ignora movimentos pequenos", () => {
    expect(nextHidden({ y: 302, lastY: 300, hidden: false })).toBe(false);
    expect(nextHidden({ y: 298, lastY: 300, hidden: true })).toBe(true);
  });
});
