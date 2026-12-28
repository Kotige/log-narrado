import { FiCheckCircle, FiClock, FiXCircle } from "react-icons/fi";
import { ESTANTE_STATUS } from "../../lib/estante";

// Etiqueta de andamento de um item da Estante: pílula em mono com ícone. Só
// usa as cores do site, com contraste de texto acima de 4,5:1:
// - Concluído: sálvia (texto terracota-dark, borda terracota);
// - Em andamento: lavanda (texto moss-dark sobre sand);
// - Abandonado: cinza (texto muted, borda sand-line).
// Por enquanto não é link; um dia pode filtrar a Estante.
const STYLES = {
  concluido: {
    Icon: FiCheckCircle,
    className: "border-terracota text-terracota-dark",
  },
  "em-andamento": {
    Icon: FiClock,
    className: "border-sand bg-sand text-moss-dark",
  },
  abandonado: { Icon: FiXCircle, className: "border-sand-line text-muted" },
};

export default function EstanteStatus({ status }) {
  const style = STYLES[status];
  if (!style) return null;
  const { Icon, className } = style;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase leading-none tracking-[0.08em] ${className}`}
    >
      <Icon size={11} aria-hidden="true" />
      {ESTANTE_STATUS[status]}
    </span>
  );
}
