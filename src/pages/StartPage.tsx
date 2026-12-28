import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
 import { getDepartments, getRandomArtworks } from "../services/cmaApi";
import type { ArtworkPreview, Department } from "../types/artwork";
import ArtworkCard from "../components/ArtworkCard";
import Badge from "../components/Badge";
import ErrorState from "../components/ErrorState";
import LoadingSkeleton from "../components/LoadingSkeleton";

// Para la obra del día recogemos el día
const DAY_OF_MONTH = new Date().getDate();

export default function StartPage() {
  const [artWorks, setArtWorks] = useState<ArtworkPreview[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  
  useEffect(() => {
    const controller = new AbortController();

    const loadArtWorks = async () => {
      try {
        setLoading(true);
        setError("");
        const [depRes, artRes] = await Promise.all([
          getDepartments(6, controller.signal),
          getRandomArtworks(12, controller.signal),
        ]);
        setDepartments(depRes.data);
        setArtWorks(artRes.data);
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        // Guarda el mensaje real para saber qué falló si hay error
        setError(e instanceof Error ? e.message : "Error al cargar la portada");
      } finally {
        setLoading(false);
      }
    };

    loadArtWorks();
    return () => controller.abort();
  }, [retryCount]); // Al pulsar "Reintentar" suma 1 y vuelve a lanzar el fetch

  if (loading) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-16">
        <LoadingSkeleton count={6} />
      </section>
    )
  } 
  if (error) {
    return (
      <section className="mx-auto max-w-6xl px-6 py-16">
        <ErrorState 
        title="No pudimos cargar la portada"
        message={error}
        onRetry={() => setRetryCount((n) => n + 1)} />
      </section>
    )
  }

  //Obra del día solo con fotos
    const imgDay = artWorks.length > 0 ? artWorks[DAY_OF_MONTH % artWorks.length] 
  : undefined;  // Selecciona un elemento rotativo según el día del mes sin salirse del array

  
  // Todas las obras menos la del día, y las 3 que se ven ahora en el carrusel
  const featureArtWorks = artWorks.filter((a) => a.id !== imgDay?.id);
  const visibleArtWorks = featureArtWorks.slice(carouselIndex, carouselIndex + 3);
  const canPrev = carouselIndex > 0;
  const canNext = carouselIndex + 3 < featureArtWorks.length;
  return (
     <div className="mx-auto flex max-w-6xl flex-col gap-20 px-6 py-16">
        {/* Obra del día */}
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="flex flex-col gap-6 animate-rise">
            <span className="text-xs font-semibold tracking-[0.16em] uppercase text-warm">
              Colección abierta · Cleveland Museum of Art
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold leading-[1.08] tracking-tight text-ink text-balance">
              Donde la luz de las estrellas aprendió a pintar
            </h1>
            <p className="max-w-[46ch] text-[17px] leading-relaxed text-muted">
              Recorre siglos de pinceladas en un atelier sin muros. Busca con tu voz,
              escucha cada obra y descubre los colores que la hicieron eterna.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/gallery"
                className="group inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-control border border-transparent bg-primary px-5 text-sm font-medium leading-none text-on-primary transition-all duration-200 hover:opacity-90"
              >
                Explorar la colección
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>

              <Link
                 to={imgDay ? `/artworks/${imgDay.id}` : "/gallery"}
                className="group inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-control border border-border-subtle bg-surface px-5 text-sm font-medium leading-none text-ink transition-all duration-200 hover:border-primary hover:text-primary"
              >
                Obra del día
                <ArrowRight
                  size={16}
                  strokeWidth={1.75}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div
              className="flex flex-wrap gap-10 border-t border-border-subtle pt-6 text-sm text-muted"
            >
              <div>
                <p><strong>41 000+</strong></p>
                <p>obras catalogadas</p>
              </div>
              <div>
                <p><strong>37 000+</strong></p>
                <p>en dominio público</p>
              </div>
              <div>
                <p><strong>6 000</strong></p>
                <p>años de historia</p>
              </div>
            </div>
          </div>
          
            {/* Foto destacada del día */}
            {imgDay && (
              <figure className="relative w-full max-w-110 justify-self-center animate-rise">
                <Link
                  to={`/artworks/${imgDay.id}`}
                  className="group block overflow-hidden rounded-card border border-border-subtle bg-surface
                  shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50"
                >
                  <div className="aspect-4/3 w-full overflow-hidden bg-subtle">
                    <img
                      src={imgDay.image_url}
                      alt={imgDay.image_alt || imgDay.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  <figcaption className="flex flex-col gap-3 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold tracking-[0.14em] uppercase text-warm">
                        Obra del día
                      </span>
                      <Badge isPublic={imgDay.is_public_domain} />
                    </div>

                    <div className="flex flex-col gap-1">
                      <h2 className="line-clamp-2 font-serif text-2xl font-semibold leading-snug text-ink">
                        {imgDay.title}
                      </h2>
                      <p className="text-sm text-muted">
                        {imgDay.artist_title || "Artista desconocido"} ·{" "}
                        {imgDay.date_display || "Fecha desconocida"}
                      </p>
                    </div>
                  </figcaption>
                </Link>
              </figure>
            )}
        </section>

        {/* Las Colecciones del Día (departamentos reales del museo) */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-warm">
                Salas temáticas
              </span>
              <h2 className="font-serif text-3xl font-semibold text-ink">
                Las Colecciones del Día
              </h2>
            </div>

            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Ver galería completa
              <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {departments.map((dept) => (
              <Link
                key={dept.id}
                to={`/gallery?dept=${encodeURIComponent(dept.title)}`}
                className="group flex items-center justify-between gap-4 rounded-card border border-border-subtle bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50"
              >
                <div className="flex flex-col gap-1">
                  <h3 className="font-serif text-lg font-semibold text-ink group-hover:text-primary">
                    {dept.title}
                  </h3>
                  <p className="text-xs text-muted">
                    {dept.usage_count.toLocaleString("es-ES")} obras
                  </p>
                </div>
                <ArrowRight
                  size={18}
                  strokeWidth={1.75}
                  className="shrink-0 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </section>

        {/* Carrusel de obras destacadas */}
        <section className="flex flex-col gap-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-warm">
                Selección curatorial
              </span>
              <h2 className="font-serif text-3xl font-semibold text-ink">
                Obras destacadas
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setCarouselIndex((i) => Math.max(0, i - 3))}
                disabled={!canPrev}
                aria-label="Obras anteriores"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-control border border-border-subtle bg-surface text-ink transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselIndex((i) => i + 3)}
                disabled={!canNext}
                aria-label="Obras siguientes"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-control border border-border-subtle bg-surface text-ink transition-colors hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleArtWorks.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        </section>

      </div>
  );
}