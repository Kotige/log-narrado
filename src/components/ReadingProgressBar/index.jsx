// Barra fina de progresso no topo das páginas de leitura. O cálculo fica em
// useReadingProgress, que também alimenta a barra de leitura.
export default function ReadingProgressBar({ progress, accentColor }) {
  // Decorativa: o leitor de tela já sabe onde está no texto.
  return (
    <div
      aria-hidden="true"
      className="fixed left-0 top-0 z-50 h-0.75 w-full bg-transparent"
    >
      <div
        className="h-full origin-left transition-transform duration-150 ease-out"
        style={{
          transform: `scaleX(${progress})`,
          backgroundColor: accentColor,
        }}
      />
    </div>
  );
}
