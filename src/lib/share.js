// Compartilhar um texto: no celular (tela de toque, com navigator.share)
// abre a folha nativa de compartilhamento; no desktop copia o link.
// Devolve o que aconteceu, para a interface avisar:
// "shared" · "copied" · "cancelled" (o leitor fechou a folha) · "failed".
export async function shareOrCopy({ title, text, url }) {
  const touch = window.matchMedia?.("(pointer: coarse)").matches;

  if (touch && navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return "shared";
    } catch (error) {
      if (error?.name === "AbortError") return "cancelled";
      // Outro erro (permissão, dados recusados): tenta copiar o link.
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    return "copied";
  } catch {
    return "failed";
  }
}
