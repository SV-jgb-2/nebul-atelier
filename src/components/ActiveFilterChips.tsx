import { X } from "lucide-react";
import type { ArtworkFilters } from "../utils/filterArtworks";

type ActiveFilterChipsProps = {
  filters: ArtworkFilters;
  onRemoveQuery: () => void;
  onRemoveDepartment: () => void;
  onRemoveType: () => void;
  onRemovePublicDomain: () => void;
  onClearAll: () => void;
};

// Chips clicables por cada filtro activo (Ley de Similitud)
export default function ActiveFilterChips({
  filters,
  onRemoveQuery,
  onRemoveDepartment,
  onRemoveType,
  onRemovePublicDomain,
  onClearAll,
}: ActiveFilterChipsProps) {
  const chips: { id: string; label: string; onRemove: () => void }[] = [];

  if (filters.query.trim()) {
    chips.push({
      id: "query",
      label: `Búsqueda: "${filters.query.trim()}"`,
      onRemove: onRemoveQuery,
    });
  }

  if (filters.department !== "all") {
    chips.push({
      id: "department",
      label: `Sala: ${filters.department}`,
      onRemove: onRemoveDepartment,
    });
  }

  if (filters.typeArt !== "all") {
    chips.push({
      id: "type",
      label: `Tipo: ${filters.typeArt}`,
      onRemove: onRemoveType,
    });
  }

  if (filters.onlyPublicDomain) {
    chips.push({
      id: "cc0",
      label: "Solo Dominio Público CC0",
      onRemove: onRemovePublicDomain,
    });
  }

  // Si no hay ningún filtro activo no pintamos nada
  if (chips.length === 0) return null;

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      aria-label="Filtros activos"
    >
      {chips.map((chip) => (
        <button
          key={chip.id}
          type="button"
          onClick={chip.onRemove}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/20"
        >
          <span>{chip.label}</span>
          <X size={13} strokeWidth={2} aria-hidden="true" />
        </button>
      ))}

      <button
        type="button"
        onClick={onClearAll}
        className="ml-1 cursor-pointer text-xs font-medium text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
      >
        Limpiar todo
      </button>
    </div>
  );
}
