import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import Badge from "../components/Badge";
import ErrorState from "../components/ErrorState";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { getArtworkById } from "../services/cmaApi";
import type { ArtworkDetail } from "../types/artwork";

export default function ArtworkDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Soloids numéricos
  const isValidId = Boolean(id && /^\d+$/.test(id));

  const [artwork, setArtwork] = useState<ArtworkDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    if (!isValidId || !id) return;

    const controller = new AbortController();

    const loadArtwork = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await getArtworkById(id, controller.signal);
        setArtwork(res.data);
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        setError(e instanceof Error ? e.message : "No se pudo cargar la obra");
      } finally {
        setLoading(false);
      }
    };

    loadArtwork();
    return () => controller.abort();
  }, [id, isValidId, retryCount]); // si cambia :id en la URL, vuelve a pedir la obra

  // ID no numérico  -> error controlado sin fetch
  if (!isValidId) {
    return (
      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16">
        <ErrorState
          title="Identificador de obra no válido"
          message="El enlace no corresponde a una obra del catálogo."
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
    );
  }

  if (error || !artwork) {
    return (
      <section className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-16">
        <ErrorState
          title="No pudimos cargar esta obra"
          message={error || "Obra no encontrada en el catálogo."}
          onRetry={() => setRetryCount((n) => n + 1)}
        />
        <div className="flex justify-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
          >
            <ArrowLeft size={16} strokeWidth={1.75} aria-hidden="true" />
            Explorar la galería
          </Link>
        </div>
      </section>
    );
  }

  // Solo mostramos en la ficha técnica los campos que realmente trae la obra
  const metadata = [
    { label: "Técnica / Material", value: artwork.medium_display },
    { label: "Dimensiones", value: artwork.dimensions },
    { label: "Origen / Cultura", value: artwork.place_of_origin },
    { label: "Tipo de obra", value: artwork.artwork_type_title },
    { label: "Sala / Departamento", value: artwork.department_title },
    { label: "Ubicación en museo", value: artwork.gallery_title },
    { label: "Créditos", value: artwork.credit_line },
  ].filter((item): item is { label: string; value: string } =>
    Boolean(item.value)
  );

  return (
    <article className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12">
      {/* Navegación de retorno (Dirección común: ← vuelve atrás) */}
      <div>
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="group inline-flex cursor-pointer items-center gap-2 rounded-control border border-border-subtle bg-surface px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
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

      {/* Layout editorial en 2 columnas: imagen a la izquierda, ficha a la derecha */}
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Imagen principal */}
        <figure className="overflow-hidden rounded-card border border-border-subtle bg-surface shadow-card">
          <div className="flex items-center justify-center bg-subtle p-4 sm:p-6">
            <img
              src={artwork.image_url}
              alt={artwork.image_alt}
              className="max-h-[70vh] w-auto rounded-control object-contain"
            />
          </div>
          {artwork.is_on_view && artwork.gallery_title && (
            <figcaption className="flex items-center gap-2 border-t border-border-subtle px-5 py-3 text-xs text-muted">
              <MapPin
                size={14}
                strokeWidth={1.75}
                className="shrink-0 text-warm"
                aria-hidden="true"
              />
              Expuesta en sala:{" "}
              <strong className="text-ink">{artwork.gallery_title}</strong>
            </figcaption>
          )}
        </figure>

        {/* Información curatorial y técnica */}
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-3">
            <Badge isPublic={artwork.is_public_domain} />
            {artwork.department_title && (
              <Link
                to={`/gallery?dept=${encodeURIComponent(artwork.department_title)}`}
                className="text-xs font-semibold tracking-[0.14em] uppercase text-warm hover:underline"
              >
                {artwork.department_title}
              </Link>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <h1 className="font-serif text-3xl font-semibold leading-tight text-ink sm:text-4xl">
              {artwork.title}
            </h1>

            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-muted">
              {artwork.artist_id ? (
                <Link
                  to={`/artists/${artwork.artist_id}`}
                  className="group inline-flex items-center gap-1 font-medium text-primary hover:underline"
                >
                  {artwork.artist_display ||
                    artwork.artist_title ||
                    "Ver ficha del artista"}
                  <ArrowRight
                    size={15}
                    strokeWidth={1.75}
                    className="transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              ) : (
                <span>
                  {artwork.artist_display ||
                    artwork.artist_title ||
                    "Artista desconocido"}
                </span>
              )}
              {artwork.date_display && <span>· {artwork.date_display}</span>}
            </div>
          </div>

          {/* Descripción curatorial (en Paso 7 conectaremos traductor EN->ES y en Paso 8 audioguía) */}
          {artwork.description && (
            <div className="rounded-card border border-border-subtle bg-surface p-5">
              <h2 className="mb-2 text-xs font-semibold tracking-[0.14em] uppercase text-warm">
                Sobre la obra
              </h2>
              <p className="text-[15px] leading-relaxed text-ink">
                {artwork.description}
              </p>
            </div>
          )}

          {/* Ficha técnica */}
          {metadata.length > 0 && (
            <div className="rounded-card border border-border-subtle bg-surface p-5">
              <h2 className="mb-4 text-xs font-semibold tracking-[0.14em] uppercase text-warm">
                Ficha técnica
              </h2>
              <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {metadata.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-0.5 border-b border-border-subtle pb-2.5 last:border-b-0"
                  >
                    <dt className="text-xs font-medium text-muted">
                      {item.label}
                    </dt>
                    <dd className="text-sm text-ink">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {artwork.copyright_notice && (
            <p className="text-xs text-muted">{artwork.copyright_notice}</p>
          )}
        </div>
      </div>
    </article>
  );
}
