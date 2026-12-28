import { ESTANTE_STATUS } from "../../lib/estante";

// Etiqueta de andamento de um item da Estante: pílula em mono, só com texto.
// Só usa as cores do site, com contraste de texto acima de 4,5:1:
// - Concluído: sálvia (texto terracota-dark, borda terracota);
// - Em andamento: lavanda (texto moss-dark sobre sand);
// - Abandonado: cinza (texto muted, borda sand-line).
// Por enquanto não é link; um dia pode filtrar a Estante.
const STYLES = {
  concluido: "border-terracota text-terracota-dark",
  "em-andamento": "border-sand bg-sand text-moss-dark",
  abandonado: "border-sand-line text-muted",
};

export default function EstanteStatus({ status }) {
  const className = STYLES[status];
  if (!className) return null;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase leading-none tracking-[0.08em] ${className}`}
    >
      {ESTANTE_STATUS[status]}
    </span>
  );
}
