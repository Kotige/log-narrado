// Monta as coleções de conteúdo (posts, contos e changelog) a partir dos
// arquivos .md. Recebe pares [caminho, texto bruto], então funciona tanto com
// o import.meta.glob do Vite (no navegador) quanto com arquivos lidos do disco
// (no build, para gerar o sitemap e as meta tags de cada página).
import { parseFrontmatter } from "./markdown.js";

const WORDS_PER_MINUTE = 200;

export function slugFromPath(path) {
  return path.split("/").pop().replace(/\.md$/, "");
}

export function estimateReadingTime(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

// Mais recente primeiro. Datas iguais são desempatadas pelo slug, para a
// ordem não depender da ordem em que os arquivos foram lidos.
export function byNewest(a, b) {
  return b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug);
}

function asString(value) {
  return typeof value === "string" ? value : "";
}

// Arquivos que começam com "_" (como os _modelo.md) nunca viram páginas.
function isTemplate(path) {
  return slugFromPath(path).startsWith("_");
}

function loadEntries(files, { includeDrafts }) {
  return files
    .filter(([path]) => !isTemplate(path))
    .map(([path, raw]) => ({
      path,
      slug: slugFromPath(path),
      ...parseFrontmatter(raw),
    }))
    .filter(({ data }) => includeDrafts || data.draft !== true);
}

function asHttpUrl(value) {
  const url = asString(value).trim();
  return /^https?:\/\//i.test(url) ? url : "";
}

export function buildPosts(files, { includeDrafts = false } = {}) {
  const posts = loadEntries(files, { includeDrafts })
    .map(({ slug, data, content }) => ({
      slug,
      title: asString(data.title) || "Sem título",
      date: asString(data.date),
      category: asString(data.category),
      tags: Array.isArray(data.tags) ? data.tags : [],
      excerpt: asString(data.excerpt),
      // Trecho opcional do próprio texto, exibido no destaque da Home.
      quote: asString(data.quote),
      // Link opcional da publicação sobre o texto no Instagram, para o bloco
      // "Comentar no Instagram". Só endereços http(s) valem: o valor vira um
      // link na página.
      instagram: asHttpUrl(data.instagram),
      draft: data.draft === true,
      content,
      readingTime: estimateReadingTime(content),
    }))
    .sort(byNewest);

  // Numeração de campo (01, 02, 03...) em ordem cronológica de publicação,
  // independente da ordem de exibição (mais recentes primeiro na listagem).
  return posts.map((post, index) => ({
    ...post,
    entryNumber: posts.length - index,
  }));
}

// Onde um arquivo está dentro de src/content/fabulario/:
// "…/fabulario/conto.md"       → { folder: "", name: "conto" }
// "…/fabulario/serie/conto.md" → { folder: "serie", name: "conto" }
// Também aceita caminhos relativos à pasta (ex.: "serie/conto.md").
export function fabularioLocation(path) {
  const parts = path.split("/");
  const name = parts.pop().replace(/\.md$/, "");
  const parent = parts.at(-1) ?? "";
  return { folder: parent === "fabulario" ? "" : parent, name };
}

// O index.md de uma pasta de série guarda os dados da série, não um conto.
function isSeriesIndex(path) {
  return fabularioLocation(path).name === "index";
}

function isInTemplateFolder(path) {
  return fabularioLocation(path).folder.startsWith("_");
}

export function buildContos(files, { includeDrafts = false } = {}) {
  const contoFiles = files.filter(
    ([path]) => !isSeriesIndex(path) && !isInTemplateFolder(path),
  );

  return loadEntries(contoFiles, { includeDrafts })
    .map(({ path, slug, data, content }) => ({
      slug,
      folder: fabularioLocation(path).folder,
      title: asString(data.title) || "Sem título",
      date: asString(data.date),
      genre: asString(data.genre),
      excerpt: asString(data.excerpt),
      cover: asString(data.cover),
      contentWarning: asString(data.contentWarning),
      series: asString(data.series),
      part: asString(data.part),
      draft: data.draft === true,
      content,
      readingTime: estimateReadingTime(content),
    }))
    .sort(byNewest);
}

// Endereço de uma série a partir do nome: "Os Escritos de Élisa" →
// "os-escritos-de-elisa". Duas grafias com o mesmo slug (diferença de
// maiúsculas, acentos ou pontuação) são consideradas a mesma série.
export function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Ordem de leitura dentro de uma série: do primeiro publicado ao último.
// Mesma data? Desempata pela parte e, por fim, pelo slug.
export function byOldest(a, b) {
  return (
    a.date.localeCompare(b.date) ||
    (Number(a.part) || 0) - (Number(b.part) || 0) ||
    a.slug.localeCompare(b.slug)
  );
}

// A série de um conto é a do campo `series` ou, se ele estiver vazio, a da
// pasta onde o arquivo está. O build/syncSeries.js mantém os dois de acordo.
function seriesSlugOf(conto) {
  return slugify(conto.series) || conto.folder;
}

// Monta o Fabulário a partir de todos os .md de src/content/fabulario/
// (inclusive os das pastas de série). Os dados de cada série vêm de
// fabulario/<série>/index.md; se ele ainda não existir (o
// build/syncSeries.js o cria), a série usa os dados do primeiro conto.
//
// Endereços: um conto avulso fica em /fabulario/<conto>; uma série, em
// /fabulario/<série>; e um conto de série, em /fabulario/<série>/<conto>.
//
// Devolve:
// - contos: todos os contos, com `series` na grafia oficial, `seriesSlug`,
//   `path` (o endereço) e `id` (único mesmo que duas séries tenham contos
//   com o mesmo nome de arquivo);
// - series: as séries com pelo menos um conto visível;
// - entries: o que aparece no índice do Fabulário — contos avulsos e
//   séries, do mais recente ao mais antigo (uma série conta pela data do
//   conto mais novo dela);
// - conflicts: slugs usados ao mesmo tempo por uma série e por um conto
//   avulso, que disputariam o mesmo endereço.
export function buildFabulario(files, options = {}) {
  const contos = buildContos(files, options);
  const seriesInfo = new Map(
    loadEntries(
      files.filter(([path]) => isSeriesIndex(path)),
      {
        includeDrafts: true,
      },
    ).map((entry) => [fabularioLocation(entry.path).folder, entry]),
  );

  const groups = new Map();
  for (const conto of contos) {
    const slug = seriesSlugOf(conto);
    if (!slug) continue;
    if (!groups.has(slug)) groups.set(slug, []);
    groups.get(slug).push(conto);
  }

  const series = [...groups]
    .map(([slug, members]) => {
      const ordered = [...members].sort(byOldest);
      const first = ordered[0];
      const { data = {}, content = "" } = seriesInfo.get(slug) ?? {};
      const title =
        asString(data.title) ||
        ordered.find((conto) => conto.series)?.series ||
        slug;

      const contosInSeries = ordered.map((conto) => ({
        ...conto,
        series: title,
        seriesSlug: slug,
        id: `${slug}/${conto.slug}`,
        path: `/fabulario/${slug}/${conto.slug}`,
      }));

      return {
        slug,
        path: `/fabulario/${slug}`,
        title,
        excerpt: asString(data.excerpt),
        genre: asString(data.genre) || first.genre,
        cover: asString(data.cover) || first.cover,
        contentWarning: asString(data.contentWarning),
        content,
        date: ordered[ordered.length - 1].date,
        readingTime: ordered.reduce((total, c) => total + c.readingTime, 0),
        contos: contosInSeries,
      };
    })
    .sort(byNewest);

  const standalone = contos
    .filter((conto) => !seriesSlugOf(conto))
    .map((conto) => ({
      ...conto,
      series: "",
      seriesSlug: "",
      id: conto.slug,
      path: `/fabulario/${conto.slug}`,
    }));

  const allContos = [
    ...standalone,
    ...series.flatMap((item) => item.contos),
  ].sort(byNewest);

  const entries = [
    ...standalone.map((conto) => ({ kind: "conto", ...conto })),
    ...series.map((item) => ({ kind: "series", ...item })),
  ].sort(byNewest);

  const seriesSlugs = new Set(series.map((item) => item.slug));
  const conflicts = standalone
    .filter((conto) => seriesSlugs.has(conto.slug))
    .map((conto) => conto.slug);

  return { contos: allContos, series, entries, conflicts };
}

// "type" esperado: "novo" | "corrigido" | "alterado" (mas aceita qualquer string).
export function buildChangelog(files, { includeDrafts = false } = {}) {
  return loadEntries(files, { includeDrafts })
    .map(({ slug, data, content }) => ({
      slug,
      title: asString(data.title),
      date: asString(data.date),
      type: asString(data.type),
      description: asString(data.description),
      content,
    }))
    .sort(byNewest);
}
