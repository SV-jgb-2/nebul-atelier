import { SearchX } from "lucide-react";

type EmptyStateProps = {
  title?: string;
  message: string;
  onClear?: () => void;
};

// Caja reutilizable para cuando una búsqueda o filtro no tiene resultados
export default function EmptyState({
  title = "Sin resultados",
  message,
  onClear,
}: EmptyStateProps) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-card border border-border-subtle bg-surface p-8 text-center">
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/12 text-primary">
        <SearchX size={22} strokeWidth={1.75} aria-hidden="true" />
      </span>

      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-2xl font-semibold text-ink">{title}</h2>
        <p className="text-sm text-muted">{message}</p>
      </div>

      {/* Solo enseñamos el botón si la pág nos pasa función de limpiar */}
      {onClear && (
        <button
          type="button"
          onClick={onClear}
          className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-control border border-border-subtle bg-subtle px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
        >
          Limpiar filtros
        </button>
      )}
    </div>
  );
}