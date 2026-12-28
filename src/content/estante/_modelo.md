---
intro:
resumo:
---

<!--
Modelo de mês da Estante. Copie este arquivo para
src/content/estante/AAAA/MM.md (ex.: estante/2027/01.md): o mês vem do
caminho. Arquivos que começam com "_" nunca aparecem no site, e os meses
ficam fora do Git, como os outros textos.

Frontmatter:
- intro: opcional. Uma frase só deste mês, mostrada acima dos itens.
- resumo: deixe vazio por enquanto (reservado para o resumo do fim do mês).

Cada item começa num "## Título" e segue esta ordem:
1. as linhas "chave: valor", logo abaixo do título, sem linha em branco;
2. uma linha em branco;
3. a nota, em texto simples (sem Markdown).

- tipo: livros, estudos, tv-cinema, jogos ou albuns-podcasts. O nome também
  vale ("TV/Cinema", "Álbuns/Podcasts"). Outro valor: o item não aparece.
- detalhe: autor, linguagem, ano, plataforma… o que ajudar a situar.
- etiqueta: opcional. concluido, em-andamento ou abandonado (acentos e
  maiúsculas não importam). Para mudar o andamento, troque só esta linha.
- data: AAAA-MM-DD. Só ordena os itens (o mais novo vem primeiro e é o que
  aparece na Home); não aparece na página.
- disponivel: opcional. Onde encontrar o conteúdo fora do blog, como link do
  Markdown: [Spotify](https://open.spotify.com/…). Também aceita só o
  endereço, que aparece com o nome do site. O link abre em nova aba; sem o
  campo, nada aparece.

Valores com dois-pontos vão entre aspas. Itens de uma mesma categoria podem
se repetir no mês.
-->

## Título do item
tipo: livros
detalhe: autor, assunto, plataforma…
etiqueta: em-andamento
data: 2027-01-05

Uma ou duas frases sobre o item. Pode ter mais de um parágrafo: deixe uma
linha em branco entre eles.

## Outro item
tipo: albuns-podcasts
detalhe: artista ou programa
etiqueta: concluido
data: 2027-01-12
disponivel: [Spotify](https://open.spotify.com/)

Nota do segundo item.
