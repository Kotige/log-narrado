import {
  FiBookOpen,
  FiMinimize2,
  FiMoon,
  FiSun,
  FiSunset,
} from "react-icons/fi";
import { FONT_SIZE, READING_THEMES, nextTheme } from "../../lib/readingThemes";

const THEME_ICONS = { light: FiSun, sepia: FiSunset, dark: FiMoon };

// Barra de leitura dos posts e contos: tamanho da letra, tema, modo leitura e
// quanto do texto já foi lido.
// - Celular: barra de ponta a ponta, logo acima das abas; no modo leitura
//   (sem abas) desce para o pé da tela.
// - md:: pílula flutuante centralizada no pé da página.
// - Só aparece com o texto em andamento (`visible`, de useReadingProgress):
//   escondida, não recebe toque nem foco (`inert`).
// As cores são as do tema de leitura invertidas (fundo = cor do texto), para
// a barra se destacar em qualquer tema.
export default function ReadingBar({
  visible,
  progress,
  fontSize,
  onFontSizeChange,
  theme,
  onThemeChange,
  readingTheme,
  focusMode,
  onToggleFocusMode,
}) {
  const canDecrease = fontSize > FONT_SIZE.min;
  const canIncrease = fontSize < FONT_SIZE.max;
  const upcoming = nextTheme(theme);
  const ThemeIcon = THEME_ICONS[theme] ?? FiSun;

  const button =
    "flex h-11 min-w-11 items-center justify-center gap-1.5 rounded-xl px-2.5 text-[14px] font-semibold transition-soft hover:bg-current/12 active:bg-current/12 disabled:opacity-40 disabled:hover:bg-transparent md:rounded-full";

  return (
    <div
      role="toolbar"
      aria-label="Controles de leitura"
      inert={!visible}
      className={`fixed inset-x-3 z-40 flex items-center gap-1 rounded-2xl p-1.5 shadow-lg transition-[opacity,translate] duration-250 ease-out md:inset-x-auto md:bottom-6 md:left-1/2 md:-translate-x-1/2 md:rounded-full md:px-2 ${
        focusMode
          ? "bottom-[calc(env(safe-area-inset-bottom)+0.75rem)]"
          : "bottom-[calc(var(--spacing-tab-bar)+env(safe-area-inset-bottom)+0.625rem)]"
      } ${visible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      style={{ backgroundColor: readingTheme.text, color: readingTheme.bg }}
    >
      <button
        type="button"
        aria-label="Diminuir letra"
        disabled={!canDecrease}
        onClick={() => onFontSizeChange(fontSize - FONT_SIZE.step)}
        className={button}
      >
        A−
      </button>
      <button
        type="button"
        aria-label="Aumentar letra"
        disabled={!canIncrease}
        onClick={() => onFontSizeChange(fontSize + FONT_SIZE.step)}
        className={button}
      >
        A+
      </button>
      <button
        type="button"
        aria-label={`Tema ${READING_THEMES[theme].label.toLowerCase()}. Mudar para ${READING_THEMES[upcoming].label.toLowerCase()}`}
        onClick={() => onThemeChange(upcoming)}
        className={button}
      >
        <ThemeIcon size={18} aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={
          focusMode ? "Sair do modo leitura" : "Entrar no modo leitura"
        }
        aria-keyshortcuts={focusMode ? "Escape" : "L"}
        aria-pressed={focusMode}
        onClick={onToggleFocusMode}
        className={button}
      >
        {focusMode ? (
          <FiMinimize2 size={18} aria-hidden="true" />
        ) : (
          <FiBookOpen size={18} aria-hidden="true" />
        )}
      </button>

      <span
        aria-hidden="true"
        className="ml-auto px-2.5 font-mono text-[11px] tabular-nums opacity-70 md:ml-1"
      >
        {Math.round(progress * 100)}%
      </span>
    </div>
  );
}
