// Planeja a sincronização das séries do Fabulário. Não toca no disco:
// devolve o que precisa ser criado, reescrito ou movido, e o
// build/syncSeries.js aplica. Os caminhos são relativos a
// src/content/fabulario/ ("conto.md", "serie/conto.md", "serie/index.md").
//
// Cada série é uma pasta com um index.md (dados da série) e os contos dela.
// A série de um conto é a do campo `series`; se ele estiver vazio, a da
// pasta onde o conto está.
//
// - Série sem index.md: cria a pasta e o index.md, com o nome e o gênero do
//   primeiro conto publicado dela.
// - Conto com a série escrita em outra grafia (mesmo slug, ex.: maiúsculas
//   ou acentos diferentes) ou com o campo vazio dentro da pasta: reescreve a
//   linha `series:` com a grafia oficial, que é o `title` do index.md.
// - Conto fora da pasta da sua série (ex.: um conto avulso que ganhou
//   `series:`): move para a pasta da série.
// - Conto avulso com o mesmo slug de uma série: avisa, porque os dois
//   disputariam o endereço /fabulario/<slug>.
import { parseFrontmatter } from "./markdown.js";
import { byOldest, fabularioLocation, slugify } from "./content.js";

const FRONTMATTER = /^---\r?\n[\s\S]*?\r?\n---/;
const SERIES_LINE = /^series:.*$/m;

function asString(value) {
  return typeof value === "string" ? value : "";
}

export function renderSeriesIndex({ title, genre }) {
  return `---
title: ${title}
excerpt:
genre: ${genre}
cover:
contentWarning:
---
`;
}

// Troca (ou acrescenta, se faltar) a linha `series:` do frontmatter; o resto
// do arquivo fica byte a byte igual.
export function setSeriesLine(raw, title) {
  const match = raw.match(FRONTMATTER);
  if (!match) return raw;

  const line = `series: ${title}`;
  const frontmatter = SERIES_LINE.test(match[0])
    ? match[0].replace(SERIES_LINE, line)
    : match[0].replace(/(\r?\n)---$/, `$1${line}$1---`);
  return frontmatter + raw.slice(match[0].length);
}

export function planSeriesSync(files) {
  const entries = files
    .map(([path, raw]) => ({ path, raw, ...fabularioLocation(path) }))
    .filter(
      ({ folder, name }) => !folder.startsWith("_") && !name.startsWith("_"),
    );

  const titles = new Map(
    entries
      .filter(({ folder, name }) => folder && name === "index")
      .map(({ folder, raw }) => [
        folder,
        asString(parseFrontmatter(raw).data.title),
      ]),
  );

  const contos = entries
    .filter(({ name }) => name !== "index")
    .map((entry) => {
      const { data } = parseFrontmatter(entry.raw);
      return {
        ...entry,
        slug: entry.name,
        date: asString(data.date),
        part: asString(data.part),
        genre: asString(data.genre),
        series: asString(data.series),
      };
    });

  const existing = new Set(entries.map(({ path }) => path));
  const create = [];
  const rewrite = [];
  const move = [];
  const warnings = [];

  for (const conto of [...contos].sort(byOldest)) {
    const slug = slugify(conto.series) || conto.folder;
    if (!slug) continue;

    if (!titles.has(slug)) {
      const title = conto.series || slug;
      titles.set(slug, title);
      create.push({
        path: `${slug}/index.md`,
        raw: renderSeriesIndex({ title, genre: conto.genre }),
      });
    }

    let raw = conto.raw;
    const title = titles.get(slug);

    if (conto.series !== title) {
      if (slugify(title) === slug) {
        raw = setSeriesLine(conto.raw, title);
      } else {
        // Um título que não gera o mesmo slug da pasta desligaria o conto
        // da série; nesse caso é melhor avisar do que reescrever.
        warnings.push(
          `${slug}/index.md tem o título "${title}", que não corresponde ao nome da pasta. ` +
            `A série de ${conto.path} não foi corrigida.`,
        );
      }
    }

    const target = `${slug}/${conto.name}.md`;
    if (target === conto.path) {
      if (raw !== conto.raw) {
        rewrite.push({ path: conto.path, from: conto.series, to: title, raw });
      }
    } else if (existing.has(target)) {
      warnings.push(
        `${conto.path} é da série "${title}", mas já existe ${target}. O conto não foi movido.`,
      );
    } else {
      existing.add(target);
      move.push({ from: conto.path, to: target, raw });
    }
  }

  for (const conto of contos) {
    if (!conto.folder && !slugify(conto.series) && titles.has(conto.slug)) {
      warnings.push(
        `${conto.path} é um conto avulso com o mesmo endereço da série "${titles.get(conto.slug)}" ` +
          `(/fabulario/${conto.slug}). Renomeie o arquivo do conto ou mude o nome da série.`,
      );
    }
  }

  return { create, rewrite, move, warnings };
}
