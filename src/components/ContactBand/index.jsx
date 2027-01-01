import {
  FiArrowUpRight,
  FiGithub,
  FiInstagram,
  FiLinkedin,
} from "react-icons/fi";
import ButtonLink from "../ButtonLink";
import { SOCIAL_LINKS } from "../../data/site";

// As redes, na ordem em que aparecem. O Instagram vem primeiro e em destaque:
// é lá que acontecem os comentários dos textos.
const LINKS = [
  { id: "instagram", icon: FiInstagram, label: "Instagram do Log Narrado" },
  { id: "github", icon: FiGithub },
  { id: "linkedin", icon: FiLinkedin },
]
  .map((link) => ({
    ...SOCIAL_LINKS.find(({ id }) => id === link.id),
    ...link,
  }))
  .filter(({ href }) => href);

const MAIN =
  "bg-terracota-dark text-bg hover:bg-[#e7e5ee] hover:text-[#1c1b23]";
const OUTLINE =
  "border border-[#e7e5ee]/30 text-[#f8f7fa] hover:border-[#e7e5ee]/50 hover:bg-[#e7e5ee]/10";

// Faixa escura "Vamos conversar", no fim da página Sobre, encostada no rodapé.
// Usa o mesmo fundo da faixa do Fabulário (.fabulario-band, no index.css).
// Celular: texto em cima e botões embaixo. md:: lado a lado.
export default function ContactBand() {
  return (
    <section
      aria-labelledby="vamos-conversar"
      className="fabulario-band relative overflow-hidden py-10 text-[#e7e5ee] md:py-14"
    >
      <div className="relative mx-auto max-w-280 px-5 md:grid md:grid-cols-2 md:items-center md:gap-10 md:px-8 lg:px-6">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#c5cbec]">
            Vamos conversar
          </span>
          <h2
            id="vamos-conversar"
            className="mb-2.5 mt-2 text-[40px] leading-none text-[#f8f7fa]"
          >
            A conversa continua fora daqui
          </h2>
          <p className="max-w-[46ch] text-[15.5px] leading-[1.55] text-[#a3abd6]">
            Os comentários sobre os textos acontecem no Instagram do blog. Para
            código e trabalho, estou no GitHub e no LinkedIn.
          </p>
        </div>

        <ul className="mt-5.5 grid gap-2.5 md:mt-0">
          {LINKS.map(({ id, href, label, icon: Icon }, index) => (
            <li key={id}>
              <ButtonLink
                href={href}
                variant="none"
                className={`w-full ${index === 0 ? MAIN : OUTLINE}`}
              >
                <Icon size={20} aria-hidden="true" />
                {label}
                <FiArrowUpRight
                  size={18}
                  aria-hidden="true"
                  className="ml-auto opacity-70"
                />
              </ButtonLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
