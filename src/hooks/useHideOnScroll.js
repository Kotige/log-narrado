import { useEffect, useState } from "react";
import { nextHidden } from "../lib/hideOnScroll";

// Diz se o Header deve sumir, conforme a direção da rolagem (regra em
// lib/hideOnScroll.js), e se a página já saiu do topo (para mostrar o filete
// embaixo do Header). Quem decide que isso só vale no celular é o CSS do
// Header: a partir de md: ele fica sempre visível.
export default function useHideOnScroll() {
  const [state, setState] = useState({ hidden: false, scrolled: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let hidden = false;
    let frame = 0;

    // A conta é feita aqui, e não dentro do setState: o React pode rodar a
    // função de atualização mais tarde, quando `lastY` já mudou.
    function update() {
      frame = 0;
      const y = window.scrollY;
      hidden = nextHidden({ y, lastY, hidden });
      lastY = y;
      const next = { hidden, scrolled: y > 4 };
      setState((current) =>
        current.hidden === next.hidden && current.scrolled === next.scrolled
          ? current
          : next,
      );
    }

    // Um cálculo por quadro, no máximo, mesmo com muitos eventos de rolagem.
    function handleScroll() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}
