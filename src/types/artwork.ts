export interface ArtworkThumbnail {
  lqip: string;
  alt_text: string;
  width: number;
  height: number;
}

export interface DominantColor {
  h: number;
  s: number;
  l: number;
}

// Datos basicos para las tarjetas del listado
export interface ArtworkPreview {
  id: number;
  title: string;
  artist_title: string | null;
  date_display: string | null;
  date_start: number | null;
  artwork_type_title: string | null;
  department_title: string | null;
  is_public_domain: boolean;
  image_id: string | null;
  thumbnail: ArtworkThumbnail | null;
}

// Ficha completa para /artworks/:id
export interface ArtworkDetail extends ArtworkPreview {
  artist_id: number | null;
  artist_display: string | null;
  place_of_origin: string | null;
  description: string | null; // viene como HTML desde la API
  medium_display: string | null;
  dimensions: string | null;
  credit_line: string | null;
  gallery_title: string | null;
  is_on_view: boolean;
  copyright_notice: string | null;
  color: DominantColor | null;
  translatedDescription?: string; // solo se rellena al traducir al espanol
}

// Datos del artista para /artists/:id
export interface Artist {
  id: number;
  title: string;
  sort_title: string;
  birth_date: number | null;
  death_date: number | null;
  description: string | null;
  agent_type_title: string | null;
}

// Colecciones / departamentos para la portada
export interface Department {
  id: string; // en esta API el id viene como texto tipo "PC-4"
  title: string;
  subtype: string;
  usage_count?: number;
}

export interface ApiPagination {
  total: number;
  limit: number;
  offset: number;
  total_pages: number;
  current_page: number;
}

export interface ApiConfig {
  iiif_url: string;
  website_url: string;
}

// Envoltorios genericos que devuelve siempre la API
export interface ApiListResponse<T> {
  pagination: ApiPagination;
  data: T[];
  config: ApiConfig;
}

export interface ApiDetailResponse<T> {
  data: T;
  config: ApiConfig;
}