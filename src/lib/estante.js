import { parseFrontmatter } from "./markdown.js";
import { normalizeText } from "./text.js";

// Um arquivo por mês, em src/content/estante/AAAA/MM.md (fora do Git, como o
// resto do conteúdo; o formato está no _modelo.md da pasta). Arquivos que
// começam com "_" ficam de fora.
const monthFiles = import.meta.glob("/src/content/estante/*/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

// Categorias aceitas na Estante (o campo `tipo` de cada item) e seus rótulos,
// na ordem em que aparecem num mês.
export const ESTANTE_TYPES = {
  livros: "Livros",
  estudos: "Estudos",
  "tv-cinema": "TV/Cinema",
  jogos: "Jogos",
  "albuns-podcasts": "Álbuns/Podcasts",
};

// Etiquetas de andamento de um item (o campo `etiqueta`, opcional).
export const ESTANTE_STATUS = {
  concluido: "Concluído",
  "em-andamento": "Em andamento",
  abandonado: "Abandonado",
};

// Transforma o que foi escrito no arquivo numa chave: sem acentos, minúsculas,
// e espaços ou barras viram hífen ("TV/Cinema" → "tv-cinema").
function toKey(value) {
  return normalizeText(value).replace(/[\s/]+/g, "-");
}

// Lê a categoria como foi escrita: aceita a chave ("tv-cinema") ou o nome
// ("TV/Cinema", "Álbuns/Podcasts"). Uma categoria desconhecida vira "".
export function parseType(value) {
  const key = toKey(value);
  return key in ESTANTE_TYPES ? key : "";
}

// Lê a etiqueta como foi escrita: acentos, maiúsculas e espaços não importam
// ("Concluído", "em andamento", "EM-ANDAMENTO"). Um valor desconhecido ou
// vazio vira "" e o item aparece sem etiqueta.
// Campo "disponivel": onde encontrar o conteúdo fora do blog. Aceita um link
// no formato do Markdown, [Max](https://…), ou só o endereço, que então
// aparece com o nome do site (max.com). Só vale http:// ou https://, para um
// endereço `javascript:` digitado por engano não virar link. Qualquer outro
// valor, ou o campo vazio, devolve null, e nada aparece na página.
export function parseAvailability(value) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  const markdown = text.match(/^\[([^\]]+)\]\((\S+)\)$/);
  const url = markdown ? markdown[2] : text;
  if (!/^https?:\/\/[^\s/]+/i.test(url)) return null;
  const label = markdown
    ? markdown[1].trim()
    : new URL(url).hostname.replace(/^www\./, "");
  return { label, url };
}

export function parseStatus(value) {
  const key = toKey(value);
  return key in ESTANTE_STATUS ? key : "";
}

const MONTH_NAMES = [
  "janeiro",
  "fevereiro",
  "março",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro",
];

// "2026-12" → { name: "dezembro", year: 2026, label: "dezembro de 2026" }.
// Um valor fora do formato volta como veio, para o mês não sumir por um erro
// de digitação.
export function monthLabel(mes) {
  const match = /^(\d{4})-(\d{2})$/.exec(String(mes));
  const index = match ? Number(match[2]) - 1 : -1;
  if (!match || !MONTH_NAMES[index]) {
    return { name: String(mes), year: null, label: String(mes) };
  }
  const name = MONTH_NAMES[index];
  const year = Number(match[1]);
  return { name, year, label: `${name} de ${year}` };
}

// "/src/content/estante/2026/12.md" → "2026-12". Fora desse formato, "".
export function monthFromPath(path) {
  const match = /(\d{4})\/(\d{2})\.md$/.exec(path);
  return match ? `${match[1]}-${match[2]}` : "";
}

// Lê o arquivo de um mês. O frontmatter traz `intro` (opcional) e `resumo`
// (reservado para o resumo do fim do mês, ainda sem uso na página). No corpo,
// cada item começa num "## Título", seguido das linhas "chave: valor" (tipo,
// detalhe, etiqueta, data) e, depois de uma linha em branco, da nota, que
// pode ter mais de um parágrafo. Um item sem título ou com categoria
// desconhecida é ignorado. Comentários HTML são ignorados.
export function parseEstanteMonth(raw, path) {
  const { data, content } = parseFrontmatter(raw);
  // Comentários HTML (<!-- … -->) são anotações do autor: não entram no site.
  const blocks = content
    .replace(/<!--[\s\S]*?-->/g, "")
    .split(/^## +/m)
    .slice(1);

  const itens = blocks.map((block, index) => {
    const lines = block.split(/\r?\n/);
    const titulo = lines[0].trim();
    let cursor = 1;
    const fieldLines = [];
    while (cursor < lines.length && /^\s*[a-z]+\s*:/i.test(lines[cursor])) {
      fieldLines.push(lines[cursor]);
      cursor += 1;
    }
    const fields = parseFrontmatter(
      `---\n${fieldLines.join("\n")}\n---\n`,
    ).data;
    const nota = lines
      .slice(cursor)
      .join("\n")
      .trim()
      .split(/\n\s*\n/)
      .map((paragraph) => paragraph.replace(/\s*\n\s*/g, " ").trim())
      .filter(Boolean)
      .join("\n\n");

    return {
      tipo: parseType(fields.tipo),
      titulo,
      detalhe: String(fields.detalhe ?? ""),
      etiqueta: parseStatus(fields.etiqueta),
      disponivel: parseAvailability(fields.disponivel),
      data: /^\d{4}-\d{2}-\d{2}$/.test(String(fields.data))
        ? String(fields.data)
        : "",
      nota,
      ordem: index,
    };
  });

  return {
    mes: monthFromPath(path),
    intro: String(data.intro ?? ""),
    resumo: String(data.resumo ?? ""),
    itens: itens.filter((item) => item.titulo && item.tipo),
  };
}

// Mais novo primeiro, pela data; sem data, vai para o fim. Empate: a ordem
// em que o item aparece no arquivo.
function byNewestItem(a, b) {
  return (
    (b.data || "").localeCompare(a.data || "") ||
    (a.ordem ?? 0) - (b.ordem ?? 0)
  );
}

// Prepara a Estante para as páginas: mês mais recente primeiro (o formato
// AAAA-MM ordena como texto), meses sem data válida ou sem itens fora da
// lista, itens de tipo desconhecido descartados, etiqueta padronizada e, em
// cada mês, os itens do mais novo para o mais antigo.
export function buildEstante(months) {
  return months
    .filter((month) => /^\d{4}-\d{2}$/.test(String(month.mes)))
    .sort((a, b) => String(b.mes).localeCompare(String(a.mes)))
    .map((month) => ({
      ...month,
      ...monthLabel(month.mes),
      itens: (month.itens ?? [])
        .filter((item) => item.tipo in ESTANTE_TYPES)
        .map((item) => ({ ...item, etiqueta: parseStatus(item.etiqueta) }))
        .sort(byNewestItem),
    }))
    .filter((month) => month.itens.length > 0);
}

// Para a Home: em cada categoria, só o item mais novo do mês. A lista sai do
// item mais recente para o mais antigo, então as primeiras posições são as
// categorias que mexeram por último (a Home do tablet mostra só 4). Espera os
// itens já ordenados por buildEstante.
export function latestByCategory(month) {
  const seen = new Set();
  return (month?.itens ?? []).filter((item) => {
    if (seen.has(item.tipo)) return false;
    seen.add(item.tipo);
    return true;
  });
}

export const estante = buildEstante(
  Object.entries(monthFiles)
    .filter(([path]) => !path.split("/").pop().startsWith("_"))
    .map(([path, raw]) => parseEstanteMonth(raw, path)),
);

// Os itens de um mês separados por categoria, na ordem fixa de ESTANTE_TYPES
// (Livros, Estudos…), para a página /estante. Dentro de cada categoria, os
// itens mantêm a ordem que já trazem (do mais novo para o mais antigo).
// Categorias sem item ficam de fora.
export function groupByCategory(itens = []) {
  return Object.keys(ESTANTE_TYPES)
    .map((tipo) => ({
      tipo,
      label: ESTANTE_TYPES[tipo],
      itens: itens.filter((item) => item.tipo === tipo),
    }))
    .filter((group) => group.itens.length > 0);
}
