// Roda antes do `npm run dev` e do `npm run build` (e sozinho com
// `npm run series`). Organiza as séries em src/content/fabulario/: cria a
// pasta e o index.md de cada série nova, move cada conto para a pasta da
// sua série e corrige a grafia da série nos contos.
// As regras estão em src/lib/seriesSync.js.
import { mkdir, readFile, readdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { planSeriesSync } from "../src/lib/seriesSync.js";

const root = fileURLToPath(
  new URL("../src/content/fabulario/", import.meta.url),
);

// Lê os .md da pasta e das subpastas (um nível), com caminhos relativos.
async function readFabulario() {
  let dirents;
  try {
    dirents = await readdir(root, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const relPaths = [];
  for (const dirent of dirents) {
    if (dirent.isFile() && dirent.name.endsWith(".md")) {
      relPaths.push(dirent.name);
    } else if (dirent.isDirectory()) {
      const inner = await readdir(path.join(root, dirent.name));
      for (const file of inner) {
        if (file.endsWith(".md")) relPaths.push(`${dirent.name}/${file}`);
      }
    }
  }

  return Promise.all(
    relPaths.map(async (rel) => [
      rel,
      await readFile(path.join(root, rel), "utf8"),
    ]),
  );
}

async function write(rel, raw) {
  await mkdir(path.dirname(path.join(root, rel)), { recursive: true });
  await writeFile(path.join(root, rel), raw);
}

const { create, rewrite, move, warnings } = planSeriesSync(
  await readFabulario(),
);

for (const { path: rel, raw } of create) {
  await write(rel, raw);
  console.log(`Série criada: fabulario/${rel}`);
}

for (const { path: rel, from, to, raw } of rewrite) {
  await write(rel, raw);
  console.log(`fabulario/${rel}: série "${from}" → "${to}"`);
}

for (const { from, to, raw } of move) {
  await write(to, raw);
  await unlink(path.join(root, from));
  console.log(`Conto movido: fabulario/${from} → fabulario/${to}`);
}

for (const warning of warnings) console.warn(`Aviso: ${warning}`);
