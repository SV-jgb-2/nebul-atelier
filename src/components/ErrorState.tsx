import { AlertTriangle, RotateCcw } from "lucide-react";

type ErrorStateProps = {
  title?: string;
  message: string;
  onRetry?: () => void;
};

// Caja de error reutilizable para fallos de red o de la API
export default function ErrorState({
  title = "No pudimos cargar las obras",
  message,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-card border border-border-subtle bg-surface p-8 text-center"
    >
      <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-error/12 text-error">
        <AlertTriangle size={22} strokeWidth={1.75} aria-hidden="true" />
      </span>

      <div className="flex flex-col gap-1">
        <h2 className="font-serif text-2xl font-semibold text-ink">{title}</h2>
        <p className="text-sm text-muted">{message}</p>
      </div>

      {/* Solo enseñamos el botón si la página nos pasa función de reintento */}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 inline-flex cursor-pointer items-center gap-2 rounded-control border border-border-subtle bg-subtle px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-primary hover:text-primary"
        >
          <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
          Reintentar
        </button>
      )}
    </div>
  );
}