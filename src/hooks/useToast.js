import { useCallback, useEffect, useRef, useState } from "react";

const DURATION_MS = 1600;

// Estado de um Toast: `showToast(texto)` mostra o aviso por um instante.
// Um aviso novo substitui o anterior e reinicia o tempo.
export default function useToast() {
  const [message, setMessage] = useState("");
  const timer = useRef(null);

  const showToast = useCallback((text) => {
    setMessage(text);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), DURATION_MS);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  return { message, showToast };
}
