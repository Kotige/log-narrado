import { Link } from "react-router-dom";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full px-5.5 font-semibold no-underline transition-colors duration-150";

const SIZES = {
  // 50 px: chamadas principais (destaque da Home). 44 px: blocos secundários.
  lg: "h-12.5 text-[15.5px]",
  md: "h-11 text-[14.5px]",
};

const VARIANTS = {
  solid: "bg-moss-dark text-bg hover:bg-ink",
  outline: "border border-sand-line text-ink hover:border-ink",
  // Sem cor: quem usa passa as cores em `className` (ex.: a faixa escura).
  none: "",
};

// Link com cara de botão, em pílula. `to` para páginas do site (React Router);
// `href` para endereços externos, que abrem em nova aba. `className` serve
// para largura ou outros ajustes; com `variant="none"`, também para as cores.
export default function ButtonLink({
  to,
  href,
  variant = "solid",
  size = "lg",
  className = "",
  children,
}) {
  const classes = `${BASE} ${SIZES[size]} ${VARIANTS[variant] ?? ""} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {children}
        <span className="sr-only"> (abre em nova aba)</span>
      </a>
    );
  }

  return (
    <Link to={to} className={classes}>
      {children}
    </Link>
  );
}
