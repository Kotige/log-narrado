import { useRef } from "react";
import useModal from "../../hooks/useModal";
import usePresence from "../../hooks/usePresence";

// Folha que sobe da parte de baixo da tela, sobre um fundo escurecido, e
// desce de volta ao fechar (Esc, toque fora ou pelo próprio conteúdo, como
// ao tocar num link). Foco, Tab e rolagem da página ficam com o useModal, e a
// permanência na página durante a saída com o usePresence.
// Enquanto desce, a folha fica `inert`: não recebe toques nem foco. Quem pede
// menos movimento não vê as animações: a folha aparece e some na hora.
export default function BottomSheet({ open, onClose, label, children }) {
  const panelRef = useRef(null);
  const { mounted, closing, onAnimationEnd } = usePresence(open);
  useModal({ open, onClose, containerRef: panelRef });

  if (!mounted) return null;

  return (
    <div
      inert={closing}
      className={`fixed inset-0 z-60 ${closing ? "motion-reduce:hidden" : ""}`}
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`absolute inset-0 bg-ink/45 ${
          closing ? "animate-fade-out" : "motion-safe:animate-fade-in"
        }`}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        onAnimationEnd={onAnimationEnd}
        className={`absolute inset-x-0 bottom-0 flex max-h-[88%] flex-col overflow-y-auto rounded-t-3xl bg-bg pb-[calc(env(safe-area-inset-bottom)+1.25rem)] pt-2.5 ${
          closing ? "animate-sheet-down" : "motion-safe:animate-sheet-up"
        }`}
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-3.5 h-1.25 w-10 shrink-0 rounded-full bg-sand-line"
        />
        {children}
      </div>
    </div>
  );
}
