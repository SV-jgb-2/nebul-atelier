import { useEffect, useState } from "react";
import type { Theme } from '../types/theme';

const STORAGE_KEY = 'nebul-theme';

// Lee el tema guardado antes del primer render (evita parpadeos)
function getInitalTheme(): Theme {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
        return saved;
    }
    // Si es la primera visita, respet el tema del sistema operativo del usuario
    const prefersDaark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDaark ? 'dark' : 'light';
}

export function useTheme() {
    const [theme, setTheme] = useState<Theme>(getInitalTheme);

    useEffect(() => {
        // 1. Conecta con CSS: activa o desactiva [data-theme='dark'] en <html>
        document.documentElement.setAttribute('data-theme', theme);
        // 2. guarda la elección para que persista al recargar
        localStorage.setItem(STORAGE_KEY, theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
    };
    
    return { theme, toggleTheme};
}