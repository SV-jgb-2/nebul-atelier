import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";

// Página 404 editorial para rutas inexistentes (path="*" en App.tsx)
export default function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 py-24 text-center">
      <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/12 text-primary">
        <Compass size={26} strokeWidth={1.75} aria-hidden="true" />
      </span>

      <div className="flex flex-col gap-2">
        <span className="text-xs font-semibold tracking-[0.18em] uppercase text-warm">
          Error 404
        </span>
        <h1 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">
          Sala no encontrada
        </h1>
        <p className="mx-auto max-w-md text-sm leading-relaxed text-muted">
          La dirección que buscas no existe en el museo o fue movida de galería.
          Puedes regresar a la portada o explorar el catálogo completo.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link
          to="/"
          className="group inline-flex h-11 items-center gap-2 rounded-control bg-primary px-5 text-sm font-medium text-on-primary transition-opacity hover:opacity-90"
        >
          <ArrowLeft
            size={16}
            strokeWidth={1.75}
            className="transition-transform group-hover:-translate-x-1"
            aria-hidden="true"
          />
          Volver al inicio
        </Link>

        <Link
          to="/gallery"
          className="group inline-flex h-11 items-center gap-2 rounded-control border border-border-subtle bg-surface px-5 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
        >
          Explorar la galería
          <ArrowRight
            size={16}
            strokeWidth={1.75}
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
