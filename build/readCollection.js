// Lê os arquivos .md de uma pasta de conteúdo e devolve pares [caminho, texto
// bruto] — o mesmo formato do import.meta.glob, que as funções de
// src/lib/content.js esperam. Usado no build (staticPages.js) e no resumo do
// Fabulário para a Home (contentSummary.js).
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

// Com `recursive`, inclui as subpastas (as séries do Fabulário) e devolve
// caminhos relativos, como "minha-serie/conto.md".
export async function readCollection(dir, { recursive = false } = {}) {
  let files;
  try {
    files = (await readdir(dir, { recursive })).filter((file) =>
      file.endsWith(".md"),
    );
  } catch (error) {
    // Pasta ainda não criada.
    if (error.code === "ENOENT") return [];
    throw error;
  }

  return Promise.all(
    files.map(async (file) => [
      file,
      await readFile(path.join(dir, file), "utf8"),
    ]),
  );
}
