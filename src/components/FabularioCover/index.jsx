// Capa de conto ou série (2:3, cantos arredondados), com uma faixa escura em
// degradê embaixo: o gênero e a duração (ou o número de contos), em `meta`.
// As capas já trazem o título desenhado na arte (ver modelo-capas-fabulario),
// então ele não é repetido por cima: fica só para leitores de tela. Sem capa,
// o título aparece escrito.
// `heading` é a tag do título (ex.: "h2" no índice), para a hierarquia da
// página; `className` acrescenta sombra, efeitos de hover etc.
export default function FabularioCover({
  cover,
  title,
  meta,
  heading: Heading = "span",
  className = "",
}) {
  return (
    <div
      className={`relative flex aspect-2/3 flex-col justify-end overflow-hidden rounded-[14px] bg-moss-dark ${className}`}
    >
      {cover && (
        <img
          src={cover}
          alt=""
          // Tamanho das capas geradas pelo `npm run capas` (2:3). Com largura
          // e altura no HTML, o navegador reserva o espaço antes da imagem
          // chegar e o card não pula ao carregar.
          width={600}
          height={900}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <span className="relative bg-linear-to-b from-transparent to-black/70 px-3.5 pb-3.5 pt-10">
        {meta && (
          <span className="block font-mono text-[10px] uppercase tracking-[0.06em] text-[#e5e3ec]">
            {meta}
          </span>
        )}
        <Heading
          className={
            cover
              ? "sr-only"
              : "mt-1 block font-display text-[21px] leading-[1.1] text-[#f8f7fa]"
          }
        >
          {title}
        </Heading>
      </span>
    </div>
  );
}
