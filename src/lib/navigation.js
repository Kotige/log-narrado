// O item de menu que leva a `to` deve aparecer como ativo em `pathname`?
// A Home só na própria Home; as outras seções também nas páginas de dentro
// delas (ex.: /posts/meu-texto marca "Crônicas").
export function isActivePath(pathname, to) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

// O caminho de volta que o Header mostra no celular no lugar do logo, nas
// páginas "de dentro" de uma seção — ou null nas outras.
// - Post ou lista filtrada por tema → "‹ Crônicas".
// - Série ou conto avulso (/fabulario/<slug>) → "‹ Fabulário".
// - Conto de série (/fabulario/<série>/<conto>) → "‹ Série", a página dela.
export function backLink(pathname, search = "") {
  if (
    pathname.startsWith("/posts/") ||
    (pathname === "/posts" && new URLSearchParams(search).has("tag"))
  ) {
    return { label: "Crônicas", to: "/posts" };
  }

  const [section, entry, story] = pathname.split("/").filter(Boolean);
  if (section !== "fabulario" || !entry) return null;
  return story
    ? { label: "Série", to: `/fabulario/${entry}` }
    : { label: "Fabulário", to: "/fabulario" };
}
