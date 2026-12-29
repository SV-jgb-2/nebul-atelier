import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowDown } from "lucide-react";
import ActiveFilterChips from "../components/ActiveFilterChips";
import ArtworkCard from "../components/ArtworkCard";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";
import LoadingSkeleton from "../components/LoadingSkeleton";
import SearchFilterBar from "../components/SearchFilterBar";
import {
  FEATURED_DEPARTMENTS,
  getArtworks,
  getTotalPages,
} from "../services/cmaApi";
import type { ArtworkPreview } from "../types/artwork";
import {
  filterAndSortArtworks,
  getUniqueOptions,
  type ArtworkFilters,
  type SortBy,
  type SortOrder,
} from "../utils/filterArtworks";

export default function GalleryPage() {
  // La sala (?dept=...) vive en la URL como fuente única de verdad
  const [searchParams, setSearchParams] = useSearchParams();
  const department = searchParams.get("dept") || "all";

  // Datos y estados de red
  const [artworks, setArtworks] = useState<ArtworkPreview[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [pageOffSet, setPageOffSet] = useState(0); // 0 = carga inicial, 1+ = cargar más
  const [retryCount, setRetryCount] = useState(0);

  // Estados de búsqueda, filtros y ordenación (igual que en TeamsPage de clase)
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [onlyPublicDomain, setOnlyPublicDomain] = useState(false);
  const [sortBy, setSortBy] = useState<SortBy>("title");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  // Guarda la pág. aleatoria inicial sin provocar re-renders
  const startPageRef = useRef<number | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadArtworks = async () => {
      try {
        setError("");
        if (pageOffSet === 0) {
          setLoading(true);
        } else {
          setLoadingMore(true);
        }

        let targetPage: number;
        if (department !== "all") {
          // Si filtramos por una sala concreta, empezamos desde su página 1
          targetPage = 1 + pageOffSet;
        } else {
          // Sin sala elegida, arrancamos en una página aleatoria del museo
          if (startPageRef.current === null) {
            const totalPages = await getTotalPages(12, controller.signal);
            startPageRef.current = Math.floor(Math.random() * totalPages) + 1;
          }
          targetPage = startPageRef.current + pageOffSet;
        }

        const res = await getArtworks(
          targetPage,
          12,
          controller.signal,
          department
        );

        // pageOffSet 0 reemplaza; pageOffSet 1+ acumula con spread (...)
        setArtworks((prev) =>
          pageOffSet === 0 ? res.data : [...prev, ...res.data]
        );
        setHasMore(targetPage < res.pagination.total_pages);
      } catch (e) {
        if (e instanceof DOMException && e.name === "AbortError") return;
        setError(e instanceof Error ? e.message : "Error al cargar la galería");
      } finally {
        setLoading(false);
        setLoadingMore(false);
      }
    };

    loadArtworks(); // arranca el fetch
    return () => controller.abort(); // cancela el fetch si salimos a medias
  }, [pageOffSet, retryCount, department]); // se repite al cargar más, reintentar o cambiar de sala

  // Cambia la sala en la URL (?dept=...) y reinicia paginación
  const handleDepartmentChange = (value: string) => {
    startPageRef.current = null;
    setPageOffSet(0);
    setTypeFilter("all");
    if (value === "all") {
      setSearchParams({});
    } else {
      setSearchParams({ dept: value });
    }
  };

  // Limpia todos los filtros activos de una vez
  const handleClearFilters = () => {
    setQuery("");
    setTypeFilter("all");
    setOnlyPublicDomain(false);
    if (department !== "all") {
      startPageRef.current = null;
      setPageOffSet(0);
      setSearchParams({});
    }
  };

  // Agrupamos filtros actuales y calculamos las obras visibles al vuelo (sin useState extra)
  const filters: ArtworkFilters = {
    query,
    department,
    typeArt: typeFilter,
    onlyPublicDomain,
    sortBy,
    sortOrder,
  };

  const departmentOptions = getUniqueOptions([
    ...FEATURED_DEPARTMENTS,
    ...artworks.map((a) => a.department_title),
  ]);
  const typeOptions = getUniqueOptions(
    artworks.map((a) => a.artwork_type_title)
  );
  const visibleArtworks = filterAndSortArtworks(artworks, filters);

  const hasActiveFilters =
    Boolean(query.trim()) ||
    department !== "all" ||
    typeFilter !== "all" ||
    onlyPublicDomain;

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-16">
      {/* Cabecera de la galería + contador vivo accesible */}
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-semibold tracking-[0.16em] uppercase text-warm">
            Catálogo vivo · Cleveland Museum of Art
          </span>
          <h1 className="font-serif text-4xl font-semibold text-ink">
            Galería de obras
          </h1>
        </div>

        <p aria-live="polite" className="text-sm text-muted">
          Mostrando{" "}
          <strong className="text-ink">{visibleArtworks.length}</strong> de{" "}
          <strong className="text-ink">{artworks.length}</strong> obras
        </p>
      </div>

      {/* Barra de búsqueda, filtros combinables y ordenación */}
      <SearchFilterBar
        filters={filters}
        departmentOptions={departmentOptions}
        typeOptions={typeOptions}
        onQueryChange={setQuery}
        onDepartmentChange={handleDepartmentChange}
        onTypeChange={setTypeFilter}
        onPublicDomainChange={setOnlyPublicDomain}
        onSortByChange={setSortBy}
        onSortOrderToggle={() =>
          setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"))
        }
      />

      {/* Chips clicables de filtros activos */}
      <ActiveFilterChips
        filters={filters}
        onRemoveQuery={() => setQuery("")}
        onRemoveDepartment={() => handleDepartmentChange("all")}
        onRemoveType={() => setTypeFilter("all")}
        onRemovePublicDomain={() => setOnlyPublicDomain(false)}
        onClearAll={handleClearFilters}
      />

      {/* Área principal: skeleton, error, estado vacío o grid de obras */}
      {loading ? (
        <LoadingSkeleton count={12} />
      ) : error && artworks.length === 0 ? (
        <ErrorState
          title="No pudimos cargar la galería"
          message={error}
          onRetry={() => setRetryCount((n) => n + 1)}
        />
      ) : visibleArtworks.length === 0 ? (
        <EmptyState
          title="Ninguna obra coincide con tu búsqueda"
          message={
            hasActiveFilters
              ? "Prueba a quitar algún filtro o buscar con otras palabras."
              : "No hay obras para mostrar ahora mismo."
          }
          onClear={hasActiveFilters ? handleClearFilters : undefined}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleArtworks.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} />
          ))}
        </div>
      )}

      {/* Si falla al pulsar "Cargar más", mostramos el error debajo sin borrar las obras */}
      {error && artworks.length > 0 && (
        <ErrorState
          title="No pudimos cargar más obras"
          message={error}
          onRetry={() => setRetryCount((n) => n + 1)}
        />
      )}

      {/* Botón paginación "Cargar más obras ↓" */}
      {!loading && hasMore && artworks.length > 0 && (
        <div className="flex justify-center pt-4">
          <button
            type="button"
            disabled={loadingMore}
            onClick={() => setPageOffSet((o) => o + 1)}
            className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-control border border-border-subtle bg-surface px-6 text-sm font-medium text-ink transition-all duration-200 hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loadingMore ? "Cargando más obras..." : "Cargar más obras"}
            <ArrowDown
              size={16}
              strokeWidth={1.75}
              className="transition-transform group-hover:translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      )}
    </section>
  );
}
