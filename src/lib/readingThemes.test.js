import { describe, expect, it } from "vitest";
import { nextTheme } from "./readingThemes";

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
