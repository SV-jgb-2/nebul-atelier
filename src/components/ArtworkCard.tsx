 import { ArrowRight } from "lucide-react";
    import { Link } from "react-router-dom";
    import type { ArtworkPreview } from "../types/artwork";
    import { getArtworkImageUrl } from "../utils/iiif";
    import Badge from "./Badge";

    type ArtworkCardProps = {
      artwork: ArtworkPreview;
      iiifUrl?: string;
    };

    export default function ArtworkCard({ artwork, iiifUrl }: ArtworkCardProps) {
      const imageUrl = getArtworkImageUrl(artwork.image_id, 400, iiifUrl);
      const altText = artwork.thumbnail?.alt_text || artwork.title;
      const artist = artwork.artist_title || "Artista desconocido";
      const year = artwork.date_display || "Fecha desconocida";

      return (
        <article className="group flex flex-col overflow-hidden rounded-card border border-border-subtle bg-surface
        shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
          <Link
            to={`/artworks/${artwork.id}`}
            className="flex flex-1 flex-col focus-visible:outline-none"
          >
            {/* Foto 4:3 con zoom muy suave al pasar el raton */}
            <div className="aspect-4/3 w-full overflow-hidden bg-subtle">
              <img
                src={imageUrl}
                alt={altText}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Contenido: Proximidad (gap-1 identidad vs gap-4 capa de accion) */}
            <div className="flex flex-1 flex-col justify-between gap-4 p-4">
              {/* Direccion comun: la ficha se desplaza junto a la flecha en hover */}
              <div className="flex flex-col gap-1 transition-transform duration-300 group-hover:translate-x-1">
                <h3 className="line-clamp-2 font-serif text-xl font-semibold leading-snug text-ink">
                  {artwork.title}
                </h3>
                <p className="text-sm text-muted">
                  {artist} · {year}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <Badge isPublic={artwork.is_public_domain} />
                <span
                  aria-hidden="true"
                  className="text-muted transition-all duration-300 group-hover:translate-x-1
                  group-hover:text-primary"
                >
                  <ArrowRight size={18} strokeWidth={1.75} />
                </span>
              </div>
            </div>
          </Link>
        </article>
      );
    }