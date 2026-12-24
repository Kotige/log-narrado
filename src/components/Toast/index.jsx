// Aviso curto no pé da tela ("Link copiado", "Letra: 20 px"). A região
// `role="status"` fica sempre na página, vazia quando não há aviso: o leitor
// de tela só anuncia mudanças numa região que já existia.
// `className` posiciona o aviso (ex.: acima da barra de leitura).
// As cores são `ink` e `bg`: nas páginas de leitura elas seguem o tema.
export default function Toast({ message, className = "" }) {
  return (
    <div
      role="status"
      className={`pointer-events-none fixed left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-[14px] text-bg shadow-lg transition-[opacity,translate] duration-200 ease-out ${
        message ? "opacity-100" : "translate-y-2.5 opacity-0"
      } ${className}`}
    >
      {message}
    </div>
  );
}
