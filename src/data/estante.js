// Estante: uma vez por mês, o que estou lendo, estudando, assistindo e jogando.
// Fica aqui, e não em Markdown, porque cada mês tem uma lista de itens, e o
// parser de frontmatter não lê listas de objetos. Também é lido no build:
// não importe componentes nem ícones aqui.
//
// Como preencher um mês novo: copie o bloco de cima e troque os textos.
// - mes: "AAAA-MM". A ordem da lista não importa; o site mostra o mais
//   recente primeiro.
// - tipo: "livros", "estudos", "tv-cinema", "jogos" ou "albuns-podcasts". Um
//   tipo diferente é ignorado (o item não aparece), sem derrubar a página.
// - detalhe: autor, linguagem, ano, plataforma… o que ajudar a situar.
// - etiqueta (opcional): "concluido", "em-andamento" ou "abandonado".
// - nota: uma ou duas frases sobre o item.

// TEXTOS PROVISÓRIOS: os itens de dezembro são de exemplo e serão substituídos.
export const ESTANTE = [
  {
    mes: "2026-12",
    intro:
      "O que passou pelas minhas mãos, pelos meus olhos e pelo controle neste mês.",
    itens: [
      {
        tipo: "livros",
        titulo: "O mundo assombrado pelos demônios",
        detalhe: "Carl Sagan",
        etiqueta: "em-andamento",
        nota: "Ceticismo e encantamento lado a lado. Tem me acompanhado na pesquisa para os contos da Elisa Barbosa.",
      },
      {
        tipo: "estudos",
        titulo: "pandas e visualização de dados",
        detalhe: "Python",
        etiqueta: "em-andamento",
        nota: "Limpando séries históricas de temperatura. O gráfico ainda não diz o que eu queria, e isso já é uma resposta.",
      },
      {
        tipo: "tv-cinema",
        titulo: "Cosmos",
        detalhe: "série documental, 1980",
        etiqueta: "concluido",
        nota: "Revi alguns episódios. A forma de contar ciência envelheceu melhor que os efeitos especiais.",
      },
      {
        tipo: "jogos",
        titulo: "PokeXGames",
        detalhe: "MMORPG",
        etiqueta: "abandonado",
        nota: "Subindo de nível devagar, com o progresso anotado num servidor no Discord.",
      },
    ],
  },
];
