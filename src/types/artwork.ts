
    // Datos basicos para las tarjetas del listado y la portada
    export interface ArtworkPreview {
      id: number;
      title: string;
      artist_title: string | null;
      date_display: string | null;
      date_start: number | null;
      artwork_type_title: string | null;
      department_title: string | null;
      is_public_domain: boolean;
      image_url: string;
      image_alt: string;
    }

    // Ficha completa para /artworks/:id
    export interface ArtworkDetail extends ArtworkPreview {
      artist_id: number | null;
      artist_display: string | null;
      place_of_origin: string | null;
      description: string | null;
      medium_display: string | null;
      dimensions: string | null;
      credit_line: string | null;
      gallery_title: string | null;
      is_on_view: boolean;
      copyright_notice: string | null;
      translatedDescription?: string; // solo se rellena al traducir al español
    }

    // Obras resumidas que devuelve Cleveland dentro de la ficha de un artista
    export interface ArtistArtworkRef {
      id: number;
      title: string;
      tombstone: string;
    }

    // Datos del artista para /artists/:id
    export interface Artist {
      id: number;
      title: string;
      nationality: string | null;
      birth_date: string | null;
      death_date: string | null;
      description: string | null;
      artworks: ArtistArtworkRef[];
    }

    // Colecciones / departamentos para la portada
    export interface Department {
      id: string;
      title: string;
      usage_count: number;
    }

    export interface ApiPagination {
      total: number;
      limit: number;
      offset: number;
      total_pages: number;
      current_page: number;
    }

    // Envoltorios genericos que devuelve nuestro servicio
    export interface ApiListResponse<T> {
      pagination: ApiPagination;
      data: T[];
    }

    export interface ApiDetailResponse<T> {
      data: T;
    }
