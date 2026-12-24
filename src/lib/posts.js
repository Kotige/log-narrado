// Posts com o texto completo: só a página de cada post usa este módulo.
// Para listar ou apontar para posts, use lib/postsSummary.js, que não carrega
// os textos (veja build/contentSummary.js).
import { buildPosts } from "./content";

const postFiles = import.meta.glob("/src/content/posts/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

// Rascunhos (draft: true) aparecem no `npm run dev`, mas não no build de produção.
export const posts = buildPosts(Object.entries(postFiles), {
  includeDrafts: !import.meta.env.PROD,
});

export function getPostBySlug(slug) {
  return posts.find((post) => post.slug === slug) ?? null;
}
