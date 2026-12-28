import { FiBookOpen, FiCode, FiFilm, FiHeadphones } from "react-icons/fi";
import { LuGamepad2 } from "react-icons/lu";

const ICONS = {
  livros: FiBookOpen,
  estudos: FiCode,
  "tv-cinema": FiFilm,
  jogos: LuGamepad2,
  "albuns-podcasts": FiHeadphones,
};

// O ícone de uma categoria da Estante num quadrado `sand`. Decorativo: o nome
// da categoria sempre aparece ao lado.
export default function EstanteTypeIcon({ tipo }) {
  const Icon = ICONS[tipo];
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-sand text-moss-dark">
      <Icon size={20} aria-hidden="true" />
    </span>
  );
}
