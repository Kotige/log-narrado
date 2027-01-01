// Progresso de 0 a 1 dentro do elemento: chega a 1 quando o texto termina,
// não quando a página (que pode ter espaço extra) termina.
export function getReadingProgress(element) {
  const rect = element.getBoundingClientRect();
  const articleHeight = rect.height - window.innerHeight;

  if (articleHeight <= 0) return 1;
  return Math.min(1, Math.max(0, -rect.top / articleHeight));
}

// Posição de rolagem (scrollY) que corresponde a um progresso de 0 a 1.
export function getScrollTopForProgress(element, progress) {
  const rect = element.getBoundingClientRect();
  const articleTop = rect.top + window.scrollY;
  const articleHeight = Math.max(0, rect.height - window.innerHeight);

  return articleTop + articleHeight * progress;
}

// A barra de leitura aparece quando o corpo do texto já ocupa boa parte da
// tela (o leitor começou a ler) e some quando o fim do texto sobe acima da
// área onde ela fica — assim não cobre os blocos que vêm depois do texto.
// `top` e `bottom` vêm do getBoundingClientRect() do corpo do texto.
const BAR_START = 0.75; // o texto começou: topo acima de 75% da tela
const BAR_AREA = 140; // altura da faixa de baixo ocupada pela barra (e abas)

export function isReadingBarVisible({ top, bottom, viewportHeight }) {
  return top < viewportHeight * BAR_START && bottom > viewportHeight - BAR_AREA;
}
