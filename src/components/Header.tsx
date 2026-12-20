import { Link, NavLink } from "react-router-dom";
import type { Theme } from "../types/theme";
import ThemeToggle from "./ThemeToggle";

type HeaderProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

export default function Header({ theme, onToggleTheme }: HeaderProps) {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-control px-3 py-1.5 text-sm font-medium transition-colors ${
      isActive
        ? "bg-subtle text-primary font-semibold"
        : "text-muted hover:bg-subtle hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link
          to="/"
          className="font-serif text-2xl font-semibold tracking-tight text-ink transition-colors hover:text-primary"
        >
          Nébul<span className="italic text-primary">&apos;</span>Atelier
        </Link>

        <div className="flex items-center gap-4">
          <nav aria-label="Navegación principal" className="flex items-center gap-1">
            <NavLink to="/" end className={navLinkClass}>
              Inicio
            </NavLink>
            <NavLink to="/gallery" className={navLinkClass}>
              Galería
            </NavLink>
          </nav>

          <span className="h-5 w-px bg-border-subtle" aria-hidden="true" />

          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}