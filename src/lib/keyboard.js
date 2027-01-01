// O leitor está digitando em algum campo? Atalhos de uma tecla só (L do modo
// leitura, / da busca) ficam desligados nesse caso, para não atrapalhar quem
// escreve.
export function isTypingTarget(target) {
  return (
    target instanceof HTMLElement &&
    (target.isContentEditable ||
      ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
  );
}
