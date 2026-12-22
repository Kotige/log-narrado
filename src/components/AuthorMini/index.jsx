import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { AUTHOR } from "../../data/site";

// Quem escreve, em uma linha, com uma seta para a página do autor.
// Celular: entre filetes. md:: card com borda, ao lado do FabularioMini.
// lg:: volta a ser uma linha, abaixo do card do Fabulário na coluna lateral.
export default function AuthorMini() {
  return (
    <div className="flex items-center gap-3.5 border-y border-sand-line py-3.5 md:rounded-2xl md:border md:p-4 lg:rounded-none lg:border-x-0 lg:border-b-0 lg:px-0 lg:pb-0 lg:pt-5">
      <img
        src={AUTHOR.avatar}
        alt=""
        width={48}
        height={48}
        loading="lazy"
        className="h-12 w-12 shrink-0 rounded-full border border-sand-line bg-sand object-cover"
      />
      <p className="text-sm leading-[1.45] text-ink">
        <strong className="font-semibold">{AUTHOR.name}</strong>,{" "}
        {AUTHOR.shortBio}
      </p>
      <Link
        to="/autor"
        aria-label="Sobre o autor"
        className="ml-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sand-line text-ink transition-colors duration-150 hover:border-moss"
      >
        <FiArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}
