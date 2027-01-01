import { useEffect, useState } from "react";
import {
  getReadingProgress,
  isReadingBarVisible,
} from "../lib/readingProgress";

// Acompanha a leitura com um único ouvinte de rolagem, para a barra fina do
// topo (ReadingProgressBar) e a barra de leitura (ReadingBar):
// - `progress` (0 a 1): quanto de `progressRef` já foi lido;
// - `barVisible`: se a barra de leitura deve aparecer, conforme o corpo do
//   texto (`textRef`) — veja isReadingBarVisible.
export default function useReadingProgress({ progressRef, textRef }) {
  const [state, setState] = useState({ progress: 0, barVisible: false });

  useEffect(() => {
    let frame = null;

    function update() {
      frame = null;
      const progressElement = progressRef.current;
      const textElement = textRef.current;
      if (!progressElement || !textElement) return;

      const { top, bottom } = textElement.getBoundingClientRect();
      const next = {
        progress: getReadingProgress(progressElement),
        barVisible: isReadingBarVisible({
          top,
          bottom,
          viewportHeight: window.innerHeight,
        }),
      };
      setState((current) =>
        current.progress === next.progress &&
        current.barVisible === next.barVisible
          ? current
          : next,
      );
    }

    // Um cálculo por quadro, no máximo, mesmo com muitos eventos de rolagem.
    function schedule() {
      if (frame === null) frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [progressRef, textRef]);

  return state;
}
