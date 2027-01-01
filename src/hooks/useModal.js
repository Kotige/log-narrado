import { useEffect, useRef } from "react";

const FOCUSABLE =
  'a[href]:not([tabindex="-1"]), button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Comportamento comum das janelas que cobrem a página (busca e folha "Mais"),
// herdado do antigo menu do Header:
// - ao abrir, o foco vai para `initialFocusRef` (ou o primeiro item) e, ao
//   fechar, volta para quem abriu;
// - Tab e Shift+Tab ficam presos dentro da janela;
// - Esc fecha;
// - a página atrás não rola;
// - os outros atalhos do site (L do modo leitura, / da busca) ficam desligados.
//   A escuta é em captura, na window, e interrompe a propagação; por isso as
//   teclas que a própria janela usa (setas, Enter) chegam por `onKeyDown`, já
//   que os handlers do React não receberiam o evento.
export default function useModal({
  open,
  onClose,
  containerRef,
  initialFocusRef,
  onKeyDown,
}) {
  // Guardados em refs para o efeito não reiniciar (e roubar o foco) a cada
  // renderização da janela.
  const onCloseRef = useRef(onClose);
  const onKeyDownRef = useRef(onKeyDown);
  useEffect(() => {
    onCloseRef.current = onClose;
    onKeyDownRef.current = onKeyDown;
  });

  useEffect(() => {
    if (!open) return;

    const opener = document.activeElement;
    const container = containerRef.current;
    const first =
      initialFocusRef?.current ?? container?.querySelector(FOCUSABLE);
    // `preventScroll`: no iOS, focar algo numa janela que ainda está entrando
    // na tela faz o Safari rolar a página atrás.
    first?.focus({ preventScroll: true });

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onCloseRef.current();
        return;
      }

      if (event.key === "Tab" && container) {
        const focusables = [...container.querySelectorAll(FOCUSABLE)];
        const firstItem = focusables[0];
        const lastItem = focusables[focusables.length - 1];
        const current = document.activeElement;

        if (!focusables.includes(current)) {
          event.preventDefault();
          firstItem?.focus();
        } else if (event.shiftKey && current === firstItem) {
          event.preventDefault();
          lastItem.focus();
        } else if (!event.shiftKey && current === lastItem) {
          event.preventDefault();
          firstItem.focus();
        }
        event.stopPropagation();
        return;
      }

      onKeyDownRef.current?.(event);
      event.stopPropagation();
    }

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("keydown", handleKeyDown, true);
      root.style.overflow = previousOverflow;
      if (opener instanceof HTMLElement && opener.isConnected) {
        opener.focus({ preventScroll: true });
      }
    };
  }, [open, containerRef, initialFocusRef]);
}
