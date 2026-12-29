import { ArrowUpDown, Search, ShieldCheck, X } from "lucide-react";
import type {
  ArtworkFilters,
  SortBy,
  SortOrder,
} from "../utils/filterArtworks";

type SearchFilterBarProps = {
  filters: ArtworkFilters;
  departmentOptions: string[];
  typeOptions: string[];
  onQueryChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onPublicDomainChange: (checked: boolean) => void;
  onSortByChange: (value: SortBy) => void;
  onSortOrderToggle: () => void;
};

// Barra controlada de búsqueda, filtros y ordenación (Ley de Proximidad: Filtrar vs Ordenar)
export default function SearchFilterBar({
  filters,
  departmentOptions,
  typeOptions,
  onQueryChange,
  onDepartmentChange,
  onTypeChange,
  onPublicDomainChange,
  onSortByChange,
  onSortOrderToggle,
}: SearchFilterBarProps) {
  const sortOrderLabel: Record<SortBy, Record<SortOrder, string>> = {
    title: { asc: "A – Z", desc: "Z – A" },
    year: { asc: "Antiguas", desc: "Recientes" },
  };

  return (
    <div className="flex flex-col gap-5 rounded-card border border-border-subtle bg-surface p-6 shadow-card">
      {/* Fila 1: Búsqueda por texto en tiempo real */}
      <div className="relative">
        <label htmlFor="gallery-search" className="sr-only">
          Buscar obras por título, artista o sala
        </label>
        <Search
          size={18}
          strokeWidth={1.75}
          className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          id="gallery-search"
          type="search"
          value={filters.query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Buscar por título, artista, época o sala..."
          className="h-11 w-full rounded-control border border-border-subtle bg-subtle pr-10 pl-10 text-sm text-ink placeholder:text-muted focus:border-primary focus:outline-none"
        />
        {filters.query && (
          <button
            type="button"
            onClick={() => onQueryChange("")}
            aria-label="Borrar texto de búsqueda"
            className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer text-muted transition-colors hover:text-ink"
          >
            <X size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Fila 2: Proximidad visual -> Bloque Filtrar separado de Bloque Ordenar */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-t border-border-subtle pt-5">
        {/* Grupo Filtrar */}
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="filter-department"
              className="text-xs font-semibold tracking-wide uppercase text-muted"
            >
              Sala / Departamento
            </label>
            <select
              id="filter-department"
              value={filters.department}
              onChange={(e) => onDepartmentChange(e.target.value)}
              className="h-10 rounded-control border border-border-subtle bg-subtle px-3 text-sm text-ink focus:border-primary focus:outline-none"
            >
              <option value="all">Todas las salas</option>
              {departmentOptions.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label
              htmlFor="filter-type"
              className="text-xs font-semibold tracking-wide uppercase text-muted"
            >
              Tipo de obra
            </label>
            <select
              id="filter-type"
              value={filters.typeArt}
              onChange={(e) => onTypeChange(e.target.value)}
              className="h-10 rounded-control border border-border-subtle bg-subtle px-3 text-sm text-ink focus:border-primary focus:outline-none"
            >
              <option value="all">Todos los tipos</option>
              {typeOptions.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-control border border-border-subtle bg-subtle px-3.5 text-sm font-medium text-ink transition-colors hover:border-primary">
            <input
              type="checkbox"
              checked={filters.onlyPublicDomain}
              onChange={(e) => onPublicDomainChange(e.target.checked)}
              className="h-4 w-4 cursor-pointer accent-primary"
            />
            <ShieldCheck
              size={15}
              strokeWidth={1.75}
              className="text-success"
              aria-hidden="true"
            />
            Solo CC0
          </label>
        </div>

        {/* Grupo Ordenar */}
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex flex-col gap-1">
            <label
              htmlFor="sort-by"
              className="text-xs font-semibold tracking-wide uppercase text-muted"
            >
              Ordenar por
            </label>
            <select
              id="sort-by"
              value={filters.sortBy}
              onChange={(e) => onSortByChange(e.target.value as SortBy)}
              className="h-10 rounded-control border border-border-subtle bg-subtle px-3 text-sm text-ink focus:border-primary focus:outline-none"
            >
              <option value="title">Título</option>
              <option value="year">Año de creación</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onSortOrderToggle}
            aria-label={`Cambiar orden: actualmente ${sortOrderLabel[filters.sortBy][filters.sortOrder]}`}
            className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-control border border-border-subtle bg-subtle px-3.5 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
          >
            <ArrowUpDown size={15} strokeWidth={1.75} aria-hidden="true" />
            {sortOrderLabel[filters.sortBy][filters.sortOrder]}
          </button>
        </div>
      </div>
    </div>
  );
}
