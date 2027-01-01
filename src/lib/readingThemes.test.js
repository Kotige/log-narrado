import { describe, expect, it } from "vitest";
import { READING_THEMES, nextTheme, readingTokenStyle } from "./readingThemes";

describe("nextTheme", () => {
  it("alterna claro → sépia → escuro → claro", () => {
    expect(nextTheme("light")).toBe("sepia");
    expect(nextTheme("sepia")).toBe("dark");
    expect(nextTheme("dark")).toBe("light");
  });

  it("um tema desconhecido vai para o primeiro", () => {
    expect(nextTheme("azul")).toBe("light");
  });
});

describe("readingTokenStyle", () => {
  it("transforma os tokens do tema em variáveis CSS", () => {
    expect(readingTokenStyle(READING_THEMES.dark)).toMatchObject({
      "--color-bg": "#1c1b23",
      "--color-ink": "#e7e5ee",
      "--color-sand-line": "#3b3946",
    });
  });

  it("o tema claro não redefine nada", () => {
    expect(readingTokenStyle(READING_THEMES.light)).toEqual({});
  });

  it("o fundo dos tokens é o mesmo fundo do tema", () => {
    for (const theme of Object.values(READING_THEMES)) {
      if (theme.tokens.bg) expect(theme.tokens.bg).toBe(theme.bg);
    }
  });
});
