import { describe, expect, it } from "vitest";
import { isReadingBarVisible } from "./readingProgress";

const viewportHeight = 800;

describe("isReadingBarVisible", () => {
  it("fica escondida enquanto o texto ainda não começou", () => {
    expect(
      isReadingBarVisible({ top: 700, bottom: 3000, viewportHeight }),
    ).toBe(false);
  });

  it("aparece com o texto ocupando a tela", () => {
    expect(
      isReadingBarVisible({ top: 300, bottom: 3000, viewportHeight }),
    ).toBe(true);
    expect(
      isReadingBarVisible({ top: -1500, bottom: 1200, viewportHeight }),
    ).toBe(true);
  });

  it("some quando o fim do texto chega à área da barra", () => {
    expect(
      isReadingBarVisible({ top: -2500, bottom: 600, viewportHeight }),
    ).toBe(false);
  });
});
