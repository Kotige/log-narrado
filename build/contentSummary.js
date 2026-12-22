// Plugin do Vite que oferece o módulo `virtual:fabulario-summary`: os contos
// e o índice do Fabulário só com os dados (título, data, gênero, capa, tempo
// de leitura, endereço…), sem o texto.
//
// Por quê: lib/contos.js carrega o texto completo de todos os contos (é o que
// as páginas de leitura precisam). Se a Home importasse esse módulo para o
// card "Novo no Fabulário" e a faixa de capas, cada visitante baixaria todos
// os contos na primeira visita — e cada conto novo pesaria mais. Com o resumo,
// o texto fica só nos pedaços das páginas dos contos e da busca.
//
// Usa as mesmas regras de src/lib/content.js, então séries, ordem e rascunhos
// (visíveis no dev, fora do build) se comportam igual ao resto do site.
import path from "node:path";
import { buildFabulario } from "../src/lib/content.js";
import { readCollection } from "./readCollection.js";

const ID = "virtual:fabulario-summary";
const RESOLVED_ID = `\0${ID}`;

function withoutText({ content, ...data }) {
  void content; // descartado de propósito: é justamente o texto
  return data;
}

function summarizeEntry(entry) {
  return entry.kind === "series"
    ? { ...withoutText(entry), contos: entry.contos.map(withoutText) }
    : withoutText(entry);
}

export default function contentSummary() {
  let fabularioDir;
  let includeDrafts;

  return {
    name: "log-narrado:content-summary",

    configResolved(config) {
      fabularioDir = path.join(config.root, "src/content/fabulario");
      includeDrafts = config.command !== "build";
    },

    resolveId(id) {
      return id === ID ? RESOLVED_ID : undefined;
    },

    async load(id) {
      if (id !== RESOLVED_ID) return undefined;

      const files = await readCollection(fabularioDir, { recursive: true });
      const { contos, entries } = buildFabulario(files, { includeDrafts });

      return [
        `export const contos = ${JSON.stringify(contos.map(withoutText))};`,
        `export const entries = ${JSON.stringify(entries.map(summarizeEntry))};`,
      ].join("\n");
    },

    // No `npm run dev`, um conto criado, editado ou apagado refaz o resumo e
    // recarrega a página, como acontece com o resto do conteúdo.
    configureServer(server) {
      function refresh(file) {
        if (!file.startsWith(fabularioDir) || !file.endsWith(".md")) return;
        const module = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (!module) return;
        server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: "full-reload" });
      }

      server.watcher.add(fabularioDir);
      for (const event of ["add", "change", "unlink"]) {
        server.watcher.on(event, refresh);
      }
    },
  };
}
