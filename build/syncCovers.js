// `npm run capas`: converte as capas originais de divulgacao/capas-originais/
// em WebP com 600 px de largura e as coloca em public/capas/, que é o que o
// site serve. Os originais (PNGs de ~3 MB) ficam fora de public/ para não irem
// para a Vercel. Só converte o que é novo ou mudou; as regras estão em
// src/lib/covers.js. Precisa do cwebp instalado (no Mint: sudo apt install webp).
import { execFile } from "node:child_process";
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { planCovers } from "../src/lib/covers.js";

const run = promisify(execFile);

const root = fileURLToPath(new URL("../", import.meta.url));
const sourceDir = path.join(root, "divulgacao/capas-originais");
const targetDir = path.join(root, "public/capas");

// 600 px cobrem o card do Fabulário em telas de alta densidade; a qualidade
// 80 deixa cada capa bem abaixo de 150 KB sem perda visível no traço.
const WIDTH = 600;
const QUALITY = 80;

async function listFiles(dir) {
  let names;
  try {
    names = await readdir(dir);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  const files = await Promise.all(
    names.map(async (name) => {
      const info = await stat(path.join(dir, name));
      return info.isFile() ? { name, mtimeMs: info.mtimeMs } : null;
    }),
  );
  return files.filter(Boolean);
}

const sources = await listFiles(sourceDir);
if (sources.length === 0) {
  console.log(
    `Nenhuma capa em ${path.relative(root, sourceDir)}/. Coloque os originais lá e rode de novo.`,
  );
  process.exit(0);
}

const { convert, upToDate, conflicts } = planCovers(
  sources,
  await listFiles(targetDir),
);

for (const { target, sources: names } of conflicts) {
  console.warn(
    `Aviso: ${names.join(" e ")} gerariam o mesmo ${target}; deixe só um deles.`,
  );
}

if (convert.length > 0) {
  try {
    await run("cwebp", ["-version"]);
  } catch {
    console.error(
      "O cwebp não foi encontrado. Instale com: sudo apt install webp",
    );
    process.exit(1);
  }
  await mkdir(targetDir, { recursive: true });
}

for (const { source, target } of convert) {
  const output = path.join(targetDir, target);
  await run("cwebp", [
    "-quiet",
    "-q",
    String(QUALITY),
    "-resize",
    String(WIDTH),
    "0",
    path.join(sourceDir, source),
    "-o",
    output,
  ]);
  const { size } = await stat(output);
  console.log(
    `Capa convertida: ${source} → public/capas/${target} (${Math.round(size / 1024)} KB)`,
  );
}

console.log(
  `${convert.length} convertida(s), ${upToDate.length} já em dia` +
    (conflicts.length > 0 ? `, ${conflicts.length} com conflito.` : "."),
);
