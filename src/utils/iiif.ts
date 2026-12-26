export type ArtworkImageSize = 200 | 400 | 843;

const DEFAULT_IIIF_URL = "https://www.artic.edu/iiif/2";

// Monta la URL de la foto con el formato IIIF del museo (400 para tarjetas, 843 para detalle)
export function getArtworkImageUrl(
  imageId: string | null,
  size: ArtworkImageSize = 400,
  iiifUrl: string = DEFAULT_IIIF_URL
): string {
  // Hay bastantes obras sin foto en la API, asi no sale imagen rota
  if (!imageId) {
    return "/placeholder-artwork.svg";
  }

  return `${iiifUrl}/${imageId}/full/${size},/0/default.jpg`;
}