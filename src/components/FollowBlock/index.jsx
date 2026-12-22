import { FiInstagram } from "react-icons/fi";
import ButtonLink from "../ButtonLink";
import { SOCIAL_LINKS } from "../../data/site";

const instagram = SOCIAL_LINKS.find((link) => link.id === "instagram");

// "Acompanhe" da Home: o ritmo de publicação e o convite para o Instagram,
// onde saem os avisos de texto novo (o blog não tem newsletter nem RSS).
// Celular: empilhado, botão na largura toda. md:: texto e botão na mesma linha.
export default function FollowBlock() {
  if (!instagram) return null;

  return (
    <section
      aria-labelledby="acompanhe"
      className="rounded-2xl bg-sand p-5 md:flex md:items-center md:justify-between md:gap-6 md:px-7 md:py-6"
    >
      <div>
        <h2
          id="acompanhe"
          className="font-display text-2xl leading-[1.1] text-ink"
        >
          Acompanhe sem perder nada
        </h2>
        <p className="mb-3.5 mt-1.5 text-sm leading-relaxed text-muted md:mb-0">
          Um texto novo a cada 15 dias, alternando entre crônica e conto.
        </p>
      </div>

      <ButtonLink
        href={instagram.href}
        size="md"
        className="w-full shrink-0 md:w-auto"
      >
        <FiInstagram size={18} aria-hidden="true" />
        Seguir no Instagram
      </ButtonLink>
    </section>
  );
}
