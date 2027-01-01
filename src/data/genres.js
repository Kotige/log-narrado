// Gêneros dos contos do Fabulário: o valor de `genre:` no frontmatter e o
// nome exibido. As cores de cada gênero ficam no GenreBadge.
// Também pode ser lido no build: não importe componentes aqui.
export const GENRE_LABELS = {
  fantasia: "Fantasia",
  terror: "Terror",
  "ficcao-cientifica": "Ficção Científica",
};

// Um gênero fora da lista aparece como foi escrito no frontmatter.
export function genreLabel(genre) {
  return GENRE_LABELS[genre] ?? genre ?? "";
}
