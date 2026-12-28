import { useEffect, useState, useRef} from "react";
import { ArrowDown } from "lucide-react";
import ErrorState from "../components/ErrorState";
import type { ArtworkPreview } from "../types/artwork";
import ArtworkCard from "../components/ArtworkCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import EmptyState from "../components/EmptyState";
import { getArtworks, getTotalPages } from "../services/cmaApi";

export default function GalleryPage() {
  const [artworks, setArtworks] = useState<ArtworkPreview[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState("");
  const [hasMore, setHasMore] = useState(true);
  const [pageOffSet, setPageOffSet] = useState(0); // 0 = carga inical 1 + = crgar mas
  const [retryCount, setRetryCount] = useState(0);

  // Guarda la pág. aleatoria (useRef) y no se cambia con re-render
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

          // Solo la primera vez elegimos página aleatoria entre 1 y el total real del museo
          if (startPageRef.current === null) {
            const totalPages = await getTotalPages(12, controller.signal);
            startPageRef.current = Math.floor(Math.random() * totalPages) + 1;
          }

          const targetPage = startPageRef.current + pageOffSet;
          const res = await getArtworks(targetPage, 12, controller.signal);

          // si acabamos de entrar guardamos las 12 primera,, si pgeOffSet < 0 
          // pulsamos cargar juntamos ls que ya teniamos mas  12 nuevas (...spread)
          setArtworks((prev) =>
            pageOffSet === 0 ? res.data : [...prev, ...res.data]
          );
          // saber si hay ms pǵ o ocultamos botón
          setHasMore(targetPage < res.pagination.total_pages);
        } catch (e) {
          if (e instanceof DOMException && e.name === "AbortError") return;
          setError(e instanceof Error ? e.message : "Error al cargar la galería");
        } finally {
          setLoading(false);
          setLoadingMore(false);
        }
      };

      loadArtworks(); // volvemos arrncar 
      return () => controller.abort(); 
    }, [pageOffSet, retryCount]); // se vuelve a ejectar al pulsar 2Cargar más o Reintentr)
  
  if (loading) {
     return (
       <section className="mx-auto max-w-6xl px-6 py-16">
         <LoadingSkeleton count={12} />
       </section>
     );
  }
   
   if (error && artworks.length === 0) {
     return (
       <section className="mx-auto max-w-6xl px-6 py-16">
         <ErrorState
           title="No pudimos cargar la galería"
           message={error}
           onRetry={() => setRetryCount((n) => n + 1)}
         />
       </section>
     );
   }

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-16">
         {/* Cabecera de la galería */}
         <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
           <div className="flex flex-col gap-1">
             <span className="text-xs font-semibold tracking-[0.16em] uppercase text-warm">
               Catálogo vivo · Cleveland Museum of Art
             </span>
             <h1 className="font-serif text-4xl font-semibold text-ink">
               Galería de obras
             </h1>
           </div>

           <p className="text-sm text-muted">
             Mostrando <strong className="text-ink">{artworks.length}</strong> obras
           </p>
         </div>

         {/* Si por lo que sea llega vacío */}
         {artworks.length === 0 ? (
           <EmptyState
             title="No hay obras para mostrar"
             message="Prueba a recargar la galería para descubrir otra selección del museo."
           />
         ) : (
           <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
             {artworks.map((artwork) => (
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
         {hasMore && (
           <div className="flex justify-center pt-4">
             <button
               type="button"
               disabled={loadingMore}
               onClick={() => setPageOffSet((o) => o + 1)}
               className="group inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-control
               border border-border-subtle bg-surface px-6 text-sm font-medium text-ink transition-all duration-200
               hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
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
  )
}