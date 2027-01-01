// O que aparece nos cards da página Sobre. Funções puras: recebem os dados já
// ordenados (do mais recente para o mais antigo) e escolhem os itens, para a
// página se atualizar sozinha a cada texto ou item novo.

// "Neste momento": a entrada mais recente do Fabulário (conto ou série) e o
// item mais novo de Estudos e de Livros no mês atual da Estante. O que não
// existir volta como null, e o card some.
export function pickNow({ entries = [], month } = {}) {
  const latest = (tipo) =>
    month?.itens?.find((item) => item.tipo === tipo) ?? null;
  return {
    writing: entries[0] ?? null,
    studying: latest("estudos"),
    reading: latest("livros"),
  };
}

// "Por onde começar": a crônica mais recente e a segunda entrada do Fabulário,
// porque a primeira já está em "Escrevendo", logo acima.
export function pickStart({ posts = [], entries = [] } = {}) {
  return { post: posts[0] ?? null, entry: entries[1] ?? null };
}
