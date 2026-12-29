import { useEffect, useState } from "react";
import {Link , useNavigate, useParams} from "react-router-dom";
import { ArrowLeft, ArrowRight, Palette } from "lucide-react";
import ErrorState from "../components/ErrorState";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { getArtistById } from "../services/cmaApi";
import type { Artist } from "../types/artwork";

export default function ArtistDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // solo ids numéricos
  const isValidId = Boolean(id && /^\d+$/.test(id));

  const [artist, setArtist] = useState<Artist | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!isValidId || !id) return;

    const controller = new AbortController();

    const loadArtist = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await getArtistById(id, controller.signal);
        setArtist(res.data);
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        setError(e instanceof Error ? e.message : "No se pudo cargar el artista");
      } finally {
        setLoading(false);
      }
    };

    loadArtist();
    return () => controller.abort();
  }, [id, isValidId, retryCount]); // si lcambia .id en la URL, vuelve a pedir la obra

  // ID no numérico -> Error controlado sin fetch
  if (!isValidId) {
    return (
      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16">
        <ErrorState
          title="Identificador de artista no válido"
          message="El enlace no corresponde a ningún artista del catálogo."
        />
        <div className="flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            Volver a la galería
          </Link>
        </div>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-16">
        <LoadingSkeleton count={1} />
      </section>
    )
  }

  if (error || !artist) {
    return(
      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16" >
        <ErrorState
          title="No pudimos cargar al artista"
          message={error || "Artista no encontrado en el catálogo."}
          onRetry={() => setRetryCount((n) => n + 1)}
        />
        <div className="flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
              Explora la galería
            </Link>
        </div>
      </section>
    )
  }

  // Montamos la línea de años solo si existe fecha de nacimiento o fallecimiento
    const lifeDates =
      artist.birth_date || artist.death_date
        ? `${artist.birth_date || "?"} – ${artist.death_date || "presente"}`
        : null;
    return (
      <article className="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-12">
        {/* Botón volver */}
        <div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="group inline-flex cursor-pointer items-center gap-2 rounded-control border
            border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors
            hover:border-primary hover:text-primary"
          >
            <ArrowLeft
              size={16}
              strokeWidth={1.75}
              className="transition-transform group-hover:-translate-x-1"
              aria-hidden="true"
            />
            Volver
          </button>
        </div>
        {/* Cabecera editorial del artista */}
        <header className="flex flex-col gap-3 border-b border-border-subtle pb-8">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase
          text-warm">
            <Palette size={14} strokeWidth={1.75} aria-hidden="true" />
            Perfil de artista
          </span>
          <h1 className="font-serif text-4xl font-semibold text-ink sm:text-5xl">
            {artist.title}
          </h1>
          {(artist.nationality || lifeDates) && (
            <p className="text-base text-muted">
              {[artist.nationality, lifeDates].filter(Boolean).join(" · ")}
            </p>
          )}
        </header>
        {/* Biografía / descripción (en Paso 7 añadiremos aquí el traductor EN->ES) */}
        {artist.description && (
          <section className="rounded-card border border-border-subtle bg-surface p-6 shadow-card">
            <h2 className="mb-2 text-xs font-semibold tracking-[0.14em] uppercase text-warm">
              Biografía y contexto
            </h2>
            <p className="text-[15px] leading-relaxed text-ink">
              {artist.description}
            </p>
          </section>
        )}
        {/* Obras del artista en el catálogo del museo */}
        {artist.artworks.length > 0 && (
          <section className="flex flex-col gap-4">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-serif text-2xl font-semibold text-ink">
                Obras en el museo
              </h2>
              <span className="text-sm text-muted">
                {artist.artworks.length}{" "}
                {artist.artworks.length === 1 ? "obra" : "obras"}
              </span>
            </div>
            <ul className="grid grid-cols-1 gap-3">
              {artist.artworks.map((work) => (
                <li key={work.id}>
                  <Link
                    to={`/artworks/${work.id}`}
                    className="group flex items-center justify-between gap-4 rounded-card border
                    border-border-subtle bg-surface p-4 shadow-card transition-all duration-200
                    hover:-translate-y-0.5 hover:border-primary/50"
                  >
                    <div className="flex flex-col gap-1">
                      <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-primary">
                        {work.title}
                      </h3>
                      <p className="line-clamp-2 text-xs text-muted">
                        {work.tombstone}
                      </p>
                    </div>
                    <ArrowRight
                      size={18}
                      strokeWidth={1.75}
                      className="shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-1
                      group-hover:text-primary"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    );
  

}