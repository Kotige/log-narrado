import { FiInstagram } from "react-icons/fi";
import ButtonLink from "../ButtonLink";
import { SOCIAL_LINKS } from "../../data/site";

const profile = SOCIAL_LINKS.find((link) => link.id === "instagram");

// Fim do post: o blog não tem comentários próprios, a conversa acontece no
// Instagram. Com o link da publicação sobre o texto (campo `instagram` do
// post), convida a comentar lá; sem ele, convida para o perfil do blog.
// Celular: ícone e texto em cima, botão na largura toda. md:: ícone, texto e
// botão numa linha.
export default function InstagramComments({ postUrl }) {
  const href = postUrl || profile.href;

  return (
    <aside
      aria-labelledby="comentarios-titulo"
      className="mt-10 grid grid-cols-[auto_1fr] items-start gap-3.5 rounded-2xl bg-sand p-5 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-4.5 md:px-6 md:py-5.5"
    >
      <span
        aria-hidden="true"
        className="flex h-11 w-11 items-center justify-center rounded-xl bg-moss-dark text-bg"
      >
        <FiInstagram size={22} />
      </span>

      <div>
        <h2
          id="comentarios-titulo"
          className="font-display text-[23px] leading-[1.15] text-ink"
        >
          {postUrl
            ? "O que você achou desta crônica?"
            : "Vamos continuar a conversa?"}
        </h2>
        <p className="mt-1 text-[14.5px] leading-normal text-muted">
          {postUrl
            ? "Os comentários deste texto acontecem no Instagram do Log Narrado, na publicação sobre ele."
            : "Este texto ainda não tem publicação própria, mas o perfil do blog está aberto para conversa."}
        </p>
      </div>

      <ButtonLink
        href={href}
        size="md"
        className="col-span-2 w-full md:col-span-1 md:w-auto md:whitespace-nowrap"
      >
        {postUrl ? "Comentar no Instagram" : "Ir para o perfil"}
        <span aria-hidden="true">↗</span>
      </ButtonLink>
    </aside>
  );
}
