# 🏛️ Nébul'Atelier — Galería Interactiva de Arte

Aplicación web SPA desarrollada en **React + TypeScript + Vite** para la **Actividad de Aprendizaje 1 (AA1)** de *Diseño de Interfaces* (2º DAM · Fundación San Valero — SEAS, Curso 2026–2027).

Combina una estética editorial clásico-moderna (inspirada en creatividad y misterio) con la colección abierta del **Art Institute of Chicago**, traducción interactiva al español, accesibilidad WCAG AA e interacción natural por voz.

- 🎨 **Guía de estilos y boceto interactivo (con capas Gestalt):** [`docs/guia-de-estilos/index.html`](docs/guia-de-estilos/index.html)

---

## 🚀 Cómo arrancar el proyecto en local

### Requisitos previos
- **Node.js** v18 o superior y **npm**.

### Instalación y ejecución
```bash
# 1. Instalar dependencias
npm install

# 2. Arrancar el servidor de desarrollo (con recarga en vivo HMR)
npm run dev
```
Abre en el navegador **`http://localhost:5173/`** *(si trabajas desde **WSL** hacia un navegador en Windows, abre **`http://127.0.0.1:5173/`**).*

### Otros comandos útiles
```bash
npm run lint     # Revisión estática con Oxlint
npm run build    # Comprobación TypeScript (tsc -b) + build de producción
npm run preview  # Previsualizar el build generado en dist/
```

---

## ✨ Funcionalidades Extra (Resumen)

- [x] **Git y Gitflow:** Flujo completo con ramas `main`, `develop`, `feature/*`, Pull Requests y commits semánticos.
- [x] **Tema Claro / Oscuro persistente:** Modos *Atelier de Mañana* (claro) y *Pinacoteca de Nébula* (oscuro) con tokens CSS (`:root`, `[data-theme="dark"]`, `@theme inline`), contraste WCAG AA, hook `useTheme` y persistencia en `localStorage`.
- [ ] **Tercera API externa:** Traducción interactiva inglés ➔ español con **Google Translate API** y caché en `sessionStorage`.
- [ ] **Interacción natural:** Búsqueda por micrófono y audioguía narrada con **Web Speech API**.
- [x] **Madurez técnica y uso crítico de IA:** Arquitectura modular, TypeScript estricto, linter `oxlint` y trazabilidad documentada.

---

## 📦 Bibliotecas y Tecnologías Utilizadas

| Tecnología / Biblioteca | Propósito | Documentación |
| :--- | :--- | :--- |
| **React 19 + TypeScript** | Componentes reutilizables, hooks y tipado estático. | [react.dev](https://react.dev/) |
| **Vite** | Entorno de desarrollo rápido (HMR) y empaquetado. | [vite.dev](https://vite.dev/) |
| **React Router (`react-router-dom`)** | Navegación SPA, rutas dinámicas y página 404. | [reactrouter.com](https://reactrouter.com/) |
| **Tailwind CSS v4 (`@tailwindcss/vite`)** | Utilidades responsive *Mobile-First*, rejilla 8pt y puente de variables `@theme inline`. | [tailwindcss.com/docs](https://tailwindcss.com/docs) |
| **Lucide React (`lucide-react`)** | Iconografía SVG vectorial ligera, accesible y adaptable a ambos temas. | [lucide.dev](https://lucide.dev/) |
| **Oxlint** | Linter ultrarrápido para calidad de código. | [oxc.rs](https://oxc.rs/) |

---

## 📚 Bibliografía y Recursos Consultados

### Material de la asignatura
- Clases, diapositivas, enunciado (`DI - AA1.pdf`) y proyectos base (`marcador-react_W4`, `w5_marcador-react_router`) de *Diseño de Interfaces* (2º DAM, Fundación San Valero — SEAS).

### Modo oscuro, diseño y React
- [React Dark Mode Components — UI Incubator](https://ui-incubator.com/es/blog/react-dark-mode-components)
- [Usando modo oscuro en tu aplicación de React — Dev.to (Franklin)](https://dev.to/franklin030601/usando-modo-oscuro-en-tu-aplicacion-de-react-m48)
- [Tutorial en vídeo sobre modo claro/oscuro en React — YouTube](https://www.youtube.com/watch?v=_8FTL-xNz9Q)
- [Tailwind CSS v4 — Documentación oficial](https://tailwindcss.com/docs)
- [Lucide Icons — Documentación oficial](https://lucide.dev/)
- [Art Institute of Chicago API & IIIF](https://api.artic.edu/docs/)