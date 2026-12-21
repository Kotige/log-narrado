import { useRef } from "react";
import useModal from "../../hooks/useModal";

// Folha que sobe da parte de baixo da tela, sobre um fundo escurecido.
// Fecha com Esc, tocando fora ou pelo próprio conteúdo (ex.: ao tocar num
// link). Foco, Tab e rolagem da página ficam com o useModal.
// Só existe enquanto está aberta; a animação de entrada é desligada para quem
// pede menos movimento.
export default function BottomSheet({ open, onClose, label, children }) {
  const panelRef = useRef(null);
  useModal({ open, onClose, containerRef: panelRef });

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-60">
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-ink/45 motion-safe:animate-fade-in"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className="absolute inset-x-0 bottom-0 flex max-h-[88%] flex-col overflow-y-auto rounded-t-3xl bg-bg pb-[calc(env(safe-area-inset-bottom)+1.25rem)] pt-2.5 motion-safe:animate-sheet-up"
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
