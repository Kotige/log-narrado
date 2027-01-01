// Regra do Header que some ao rolar (useHideOnScroll), separada para testes.
// Perto do topo ele sempre aparece; abaixo disso, some ao rolar para baixo e
// volta ao rolar para cima. Movimentos menores que DELTA (o dedo tremendo, o
// "quique" do iOS) não mudam nada, para o Header não piscar.
const TOP = 60;
const DELTA = 4;

export function nextHidden({ y, lastY, hidden }) {
  if (y < TOP) return false;
  const dy = y - lastY;
  if (dy > DELTA) return true;
  if (dy < -DELTA) return false;
  return hidden;
}
