type LoadingSkeletonProps = {
  count?: number;
};

// Tarjetas de carga con la misma silueta que ArtworkCard mientras responde la API
export default function LoadingSkeleton({ count = 6 }: LoadingSkeletonProps) {
  return (
    <div
      className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      role="status"
      aria-label="Cargando obras de arte..."
    >
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          aria-hidden="true"
          className="flex animate-pulse flex-col overflow-hidden rounded-card border border-border-subtle bg-surface"
        >
          <div className="aspect-4/3 w-full bg-subtle" />

          <div className="flex flex-1 flex-col justify-between gap-4 p-4">
            <div className="flex flex-col gap-2">
              <div className="h-5 w-3/4 rounded bg-subtle" />
              <div className="h-4 w-1/2 rounded bg-subtle" />
            </div>

            <div className="h-6 w-36 rounded-full bg-subtle" />
          </div>
        </div>
      ))}
    </div>
  );
}