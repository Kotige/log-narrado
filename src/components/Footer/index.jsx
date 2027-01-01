import { Link } from "react-router-dom";
import { FOOTER_COLUMNS, FOOTER_SOCIAL_IDS } from "../../data/navigation";
import { SITE_DESCRIPTION, SITE_NAME, SOCIAL_LINKS } from "../../data/site";

const SOCIAL = FOOTER_SOCIAL_IDS.map((id) =>
  SOCIAL_LINKS.find((link) => link.id === id),
).filter(Boolean);

// No celular, cada link ocupa 44 px de altura para o toque; a partir de md:,
// com mouse, a lista fica mais compacta.
const LINK_CLASS =
  "flex min-h-11 w-fit items-center text-[15px] text-ink no-underline transition-colors duration-150 hover:text-moss md:min-h-0 md:py-0.75";

function Column({ title, children }) {
  return (
    <div>
      <h2 className="mb-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
        {title}
      </h2>
      <ul className="flex flex-col md:gap-0.5">{children}</ul>
    </div>
  );
}

// Rodapé em quatro colunas: marca e descrição · Ler · O site · Acompanhar.
// No celular, a marca fica em cima e as colunas de links em duas por linha.
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-sand-line bg-bg">
      <div className="mx-auto max-w-6xl px-5 pb-6 pt-7 md:px-8 md:pb-7 md:pt-10">
        <div className="grid grid-cols-2 gap-6 md:grid-cols-[2fr_1fr_1fr_1fr] md:gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link
              to="/"
              className="font-display text-[23px] text-ink no-underline transition-colors duration-150 hover:text-moss-dark md:text-[25px]"
            >
              {SITE_NAME}
            </Link>
            <p className="mt-1.5 max-w-[36ch] text-[14.5px] leading-relaxed text-muted">
              {SITE_DESCRIPTION}
            </p>
          </div>

          {FOOTER_COLUMNS.map(({ title, links }) => (
            <Column key={title} title={title}>
              {links.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className={LINK_CLASS}>
                    {label}
                  </Link>
                </li>
              ))}
            </Column>
          ))}

          <Column title="Acompanhar">
            {SOCIAL.map(({ id, label, href }) => (
              <li key={id}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  {label}
                  <span className="sr-only"> (abre em nova aba)</span>
                </a>
              </li>
            ))}
          </Column>
        </div>

        <div className="mt-6 border-t border-sand-line pt-4 text-[13px] text-muted md:flex md:justify-between">
          <p>
            © {year} {SITE_NAME}
          </p>
        </div>
      </div>
    </footer>
  );
}
