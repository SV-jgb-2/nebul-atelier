 import { Moon, Sun } from "lucide-react";
    import type { Theme } from "../types/theme";

    type ThemeToggleProps = {
      theme: Theme;
      onToggle: () => void;
    };

    export default function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
      const isDark = theme === "dark";

      return (
        <button
          type="button"
          onClick={onToggle}
          aria-label={isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"}
          aria-pressed={isDark}
          title={isDark ? "Modo claro · Atelier de Mañana" : "Modo oscuro · Pinacoteca de Nébula"}
          className="
            group inline-flex h-10 w-10 items-center justify-center rounded-full
            border border-border-subtle bg-surface text-ink
            transition-all duration-300 cursor-pointer
            hover:border-warm hover:text-warm active:scale-90
          "
        >
          {/* En oscuro mostramos Sol (ir a claro); en claro mostramos Luna (ir a oscuro) */}
          <span className="transition-transform duration-300 group-hover:rotate-12">
            {isDark ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
          </span>
        </button>
      );
    }