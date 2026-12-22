import { useEffect, useState } from "react";

// Se o navegador não avisar o fim da animação de saída (aba em segundo plano,
// animação cancelada), a janela sai mesmo assim depois deste tempo.
const FALLBACK_MS = 400;

// Mantém uma janela (folha "Mais", busca) na página enquanto ela anima a
// saída. Sem isso, ao fechar, o React a removeria na hora e não haveria
// animação de saída.
// - `mounted`: se a janela deve estar na página;
// - `closing`: fechada, mas ainda animando a saída;
// - `onAnimationEnd`: vai no elemento que anima a saída; quando a animação
//   dele termina, a janela sai da página.
export default function usePresence(open) {
  const [mounted, setMounted] = useState(open);

  // Abrir monta na hora. Ajustar o estado durante a renderização (em vez de
  // num efeito) evita um quadro com a janela ainda ausente.
  if (open && !mounted) setMounted(true);

  const closing = mounted && !open;

  useEffect(() => {
    if (!closing) return;
    const timer = setTimeout(() => setMounted(false), FALLBACK_MS);
    return () => clearTimeout(timer);
  }, [closing]);

  function onAnimationEnd(event) {
    // Animações de elementos de dentro também disparam este evento.
    if (closing && event.target === event.currentTarget) setMounted(false);
  }

  return { mounted, closing, onAnimationEnd };
}
