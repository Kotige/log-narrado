// Regras do `npm run capas` (build/syncCovers.js): as capas originais, grandes,
// ficam em divulgacao/capas-originais/; o site serve versões leves em WebP em
// public/capas/, com o mesmo nome de arquivo e a extensão trocada.
// Aqui só se decide o que converter; ler pastas e chamar o cwebp fica no script.

const SOURCE_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

function splitName(fileName) {
  const dot = fileName.lastIndexOf(".");
  if (dot <= 0) return null;
  return {
    base: fileName.slice(0, dot),
    ext: fileName.slice(dot).toLowerCase(),
  };
}

// `sources` e `targets` são listas de { name, mtimeMs } das duas pastas.
// Uma capa é (re)convertida quando a versão WebP não existe ou é mais antiga
// que o original — assim, trocar a arte e rodar o comando de novo basta.
// Dois originais com o mesmo nome e extensões diferentes (ex.: .png e .jpg)
// gerariam o mesmo .webp; nesse caso nenhum dos dois é convertido e o
// conflito é avisado, para o autor escolher qual fica.
export function planCovers(sources, targets) {
  const targetTimes = new Map(targets.map((t) => [t.name, t.mtimeMs]));
  const byTarget = new Map();

  for (const source of sources) {
    const parts = splitName(source.name);
    if (!parts || !SOURCE_EXTENSIONS.includes(parts.ext)) continue;
    const target = `${parts.base}.webp`;
    byTarget.set(target, [...(byTarget.get(target) ?? []), source]);
  }

  const convert = [];
  const upToDate = [];
  const conflicts = [];

  for (const [target, group] of [...byTarget].sort(([a], [b]) =>
    a.localeCompare(b),
  )) {
    if (group.length > 1) {
      conflicts.push({ target, sources: group.map((s) => s.name).sort() });
      continue;
    }
    const [source] = group;
    const targetTime = targetTimes.get(target);
    if (targetTime === undefined || targetTime < source.mtimeMs) {
      convert.push({ source: source.name, target });
    } else {
      upToDate.push(target);
    }
  }

  return { convert, upToDate, conflicts };
}
