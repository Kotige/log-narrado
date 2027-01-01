// Esqueleto mostrado enquanto o código de uma página é baixado (fallback do
// Suspense em App.jsx). Imita o topo comum das páginas — rótulo, título,
// subtítulo e alguns blocos de texto — para a troca de página não piscar em
// branco. Quem pede menos movimento vê os blocos parados.
const LINES = ["w-full", "w-11/12", "w-full", "w-4/5", "w-2/3"];

export default function PageSkeleton() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mx-auto flex w-full max-w-250 flex-col gap-10 px-8 py-20 motion-safe:animate-pulse"
    >
      <span className="sr-only">Carregando…</span>

      <div className="flex flex-col gap-4" aria-hidden="true">
        <div className="h-3 w-24 rounded-sm bg-sand" />
        <div className="h-10 w-3/4 rounded-sm bg-sand md:w-1/2" />
        <div className="h-4 w-full rounded-sm bg-sand md:w-2/3" />
      </div>

      <div
        className="flex flex-col gap-3 border-t border-sand-line pt-10"
        aria-hidden="true"
      >
        {LINES.map((width, index) => (
          <div key={index} className={`h-4 rounded-sm bg-sand ${width}`} />
        ))}
      </div>
    </div>
  );
}
