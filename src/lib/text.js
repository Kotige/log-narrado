// Normalização de texto compartilhada pela busca do site e pelos filtros de
// /posts. Fica num módulo à parte para os dois poderem usá-la sem um
// importar o outro.

// Minúsculas, sem acentos e com espaços simples: "Ficção  Científica" e
// "ficcao cientifica" viram o mesmo texto. Hífens contam como espaço, para
// slugs como "ficcao-cientifica" casarem com o que o leitor digita.
export function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
