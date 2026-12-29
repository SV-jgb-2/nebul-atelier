import type { ArtworkPreview } from "../types/artwork";

export type SortBy = "title" | "year";
export type SortOrder = "asc" | "desc";

export interface ArtworkFilters {
  query: string;
  department: string; // todo o nombre exacto del departamento
  typeArt: string; // todo o tipo de obra (pintura, scultura)
  onlyPublicDomain: boolean;
  sortBy: SortBy;
  sortOrder:SortOrder; 
}

 // Quita mayúsculas, espacios sobrantes y tildes ("Velázquez" -> "velazquez")
    function normalizeText(text: string): string {
      return text
        .trim()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    }

    // Filtra combinalble y ordena sin mutar el array original
    export function filterAndSortArtworks(
      artworks: ArtworkPreview[],
      filters: ArtworkFilters
    ): ArtworkPreview[] {
      const normalizedQuery = normalizeText(filters.query);

      const filtered = artworks.filter((artwork) => {
        if (
          filters.department !== "all" &&
          artwork.department_title !== filters.department
        ) {
          return false;
        }

        if (
          filters.typeArt !== "all" &&
          artwork.artwork_type_title !== filters.typeArt
        ) {
          return false;
        }

        if (filters.onlyPublicDomain && !artwork.is_public_domain) {
          return false;
        }

        if (!normalizedQuery) return true;

        // Juntamos todos los campos buscables en un solo texto
        const searchableText = normalizeText(
          [
            artwork.title,
            artwork.artist_title,
            artwork.department_title,
            artwork.artwork_type_title,
            artwork.date_display,
          ]
            .filter(Boolean)
            .join(" ")
        );

        return searchableText.includes(normalizedQuery);
      });

      // Spread [...] antes de .sort() porque .sort() muta el array original
      return [...filtered].sort((a, b) => {
        let comparison = 0;

        if (filters.sortBy === "title") {
          comparison = a.title.localeCompare(b.title);
        } else {
          // Las obras sin año (null) van siempre al final
          if (a.date_start === null && b.date_start === null) return 0;
          if (a.date_start === null) return 1;
          if (b.date_start === null) return -1;
          comparison = a.date_start - b.date_start;
        }

        return filters.sortOrder === "asc" ? comparison : -comparison;
      });
    }

    // Saca opciones únicas ordenadas (sin duplicados ni null) para los <select>
    export function getUniqueOptions(values: (string | null)[]): string[] {
      const validValues = values.filter((v): v is string => Boolean(v));
      return Array.from(new Set(validValues)).sort((a, b) => a.localeCompare(b));
    }