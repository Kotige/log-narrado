// Plugin do Vite que oferece versões leves do conteúdo, só com os dados
// (título, data, resumo, temas, gênero, capa, tempo de leitura, endereço…),
// sem o texto:
// - `virtual:posts-summary`: os posts;
// - `virtual:fabulario-summary`: os contos, as séries e o índice do Fabulário.
//
// Por quê: lib/posts.js e lib/contos.js carregam o texto completo de todos os
// textos (é o que as páginas de leitura precisam). Se a Home, a lista de
// crônicas ou a busca importassem esses módulos, cada visitante baixaria
// todos os textos — e cada texto novo pesaria mais. Com os resumos, o texto
// fica só nos pedaços das páginas de leitura.
//
// Usa as mesmas regras de src/lib/content.js, então séries, ordem, numeração
// e rascunhos (visíveis no dev, fora do build) se comportam igual ao resto do
// site.
import path from "node:path";
import { buildFabulario, buildPosts } from "../src/lib/content.js";
import { readCollection } from "./readCollection.js";

function withoutText({ content, ...data }) {
  void content; // descartado de propósito: é justamente o texto
  return data;
}

// Uma série leva a lista dos seus contos, que também perde os textos.
function summarizeSeries(series) {
  return { ...withoutText(series), contos: series.contos.map(withoutText) };
}

// No índice do Fabulário, cada entrada é uma série ou um conto avulso.
function summarizeEntry(entry) {
  return entry.kind === "series" ? summarizeSeries(entry) : withoutText(entry);
}

// Cada módulo virtual: a pasta de onde vem (em src/content/) e o que exporta.
const SUMMARIES = {
  "virtual:posts-summary": {
    folder: "posts",
    recursive: false,
    build: (files, options) => ({
      posts: buildPosts(files, options).map(withoutText),
    }),
  },
  "virtual:fabulario-summary": {
    folder: "fabulario",
    recursive: true,
    build: (files, options) => {
      const { contos, series, entries } = buildFabulario(files, options);
      return {
        contos: contos.map(withoutText),
        series: series.map(summarizeSeries),
        entries: entries.map(summarizeEntry),
      };
    },
  },
};

const resolvedId = (id) => `\0${id}`;

export default function contentSummary() {
  let contentDir;
  let includeDrafts;

  const dirOf = (id) => path.join(contentDir, SUMMARIES[id].folder);

  return {
    name: "log-narrado:content-summary",

    configResolved(config) {
      contentDir = path.join(config.root, "src/content");
      includeDrafts = config.command !== "build";
    },

    resolveId(id) {
      return id in SUMMARIES ? resolvedId(id) : undefined;
    },

    async load(resolved) {
      const id = Object.keys(SUMMARIES).find(
        (key) => resolvedId(key) === resolved,
      );
      if (!id) return undefined;

      const { recursive, build } = SUMMARIES[id];
      const files = await readCollection(dirOf(id), { recursive });
      const exports = build(files, { includeDrafts });

      return Object.entries(exports)
        .map(
          ([name, value]) => `export const ${name} = ${JSON.stringify(value)};`,
        )
        .join("\n");
    },

    // No `npm run dev`, um texto criado, editado ou apagado refaz o resumo da
    // pasta dele e recarrega a página, como acontece com o resto do conteúdo.
    configureServer(server) {
      function refresh(file) {
        if (!file.endsWith(".md")) return;
        for (const id of Object.keys(SUMMARIES)) {
          if (!file.startsWith(dirOf(id) + path.sep)) continue;
          const module = server.moduleGraph.getModuleById(resolvedId(id));
          if (!module) continue;
          server.moduleGraph.invalidateModule(module);
          server.ws.send({ type: "full-reload" });
        }
      }

      for (const id of Object.keys(SUMMARIES)) server.watcher.add(dirOf(id));
      for (const event of ["add", "change", "unlink"]) {
        server.watcher.on(event, refresh);
      }
    },
  };
}
