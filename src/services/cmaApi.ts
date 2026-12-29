import type {
  ApiDetailResponse,
  ApiListResponse,
  Artist,
  ArtworkDetail,
  ArtworkPreview,
  Department,
} from "../types/artwork";

const BASE_URL =  "https://openaccess-api.clevelandart.org/api"

//  12 Salas reales del museo para "Las Colecciones del Día" en la portada
export const FEATURED_DEPARTMENTS = [
   "European Painting and Sculpture",
      "American Painting and Sculpture",
      "Modern European Painting and Sculpture",
      "Medieval Art",
      "Japanese Art",
      "Egyptian and Ancient Near Eastern Art",
      "Chinese Art",
      "Greek and Roman Art",
      "Islamic Art",
      "Indian and Southeast Asian Art",
      "Decorative Art and Design",
      "Art of the Americas",
];

// Tipos internos del JSON tal cual viene de Cleveland (no salen de este archivo)
interface CmaCreatorSummary {
  id: number;
  name?: string | null;
  description?: string | null;
}

interface CmaArtworkRaw {
  id: number;
  title: string;
  creators?: CmaCreatorSummary[];
  creation_date?: string | null;
  creation_date_earliest?: number | null;
  type?: string | null;
  department?: string | null;
  share_license_status?: string | null;
  images?: {
    web?: {
      url?: string;
    };
  } | null;
  culture?: string[] | null;
  description?: string | null;
  did_you_know?: string | null;
  tombstone?: string | null;
  technique?: string | null;
  measurements?: string | null;
  creditline?: string | null;
  current_location?: string | null;
  copyright?: string | null;
}

interface CmaCreatorRaw {
  id: number;
  name: string;
  nationality?: string | null;
  birth_year?: string | null;
  death_year?: string | null;
  biography?: string | null;
  description?: string | null;
  artworks?: {
    id: number;
    title: string;
    tombstone: string;
  }[];
}

interface CmaListResponseRaw<T> {
  info: {
    total: number;
  };
  data: T[];
}

interface CmaDetailResponseRaw<T> {
  data: T;
}

// Traduce una obra cruda de Cleveland a nuestro ArtworkPreview
function mapArtworkPreview(raw: CmaArtworkRaw): ArtworkPreview {
  const mainCreator = raw.creators?.[0];
  const artistName = mainCreator?.name || null;

  return {
    id: raw.id,
    title: raw.title,
    artist_title: artistName,
    date_display: raw.creation_date || null,
    date_start: raw.creation_date_earliest ?? null,
    artwork_type_title: raw.type || null,
    department_title: raw.department || null,
    is_public_domain: raw.share_license_status === "CC0",
    image_url: raw.images?.web?.url || "/placeholder-artwork.svg",
    image_alt: artistName ? `${raw.title}, por ${artistName}` : raw.title,
  };
}

// Reutiliza los campos base con spread (...) y añade los del detalle
function mapArtworkDetail(raw: CmaArtworkRaw): ArtworkDetail {
  const mainCreator = raw.creators?.[0];

  return {
    ...mapArtworkPreview(raw),
    artist_id: mainCreator?.id ?? null,
    artist_display: mainCreator?.description || mainCreator?.name || null,
    place_of_origin: raw.culture?.length ? raw.culture.join(", ") : null,
    description: raw.description || raw.did_you_know || raw.tombstone || null,
    medium_display: raw.technique || null,
    dimensions: raw.measurements || null,
    credit_line: raw.creditline || null,
    gallery_title: raw.current_location || null,
    is_on_view: Boolean(raw.current_location),
    copyright_notice: raw.copyright || null,
  };
}

function mapArtist(raw: CmaCreatorRaw): Artist {
  return {
    id: raw.id,
    title: raw.name,
    nationality: raw.nationality || null,
    birth_date: raw.birth_year || null,
    death_date: raw.death_year || null,
    description: raw.biography || raw.description || null,
    artworks: raw.artworks ?? [],
  };
}

// Listado paginado de obras con imagen (opcionalmente filtrado por sala/departamento)
export async function getArtworks(
  page = 1,
  limit = 12,
  signal?: AbortSignal,
  department?: string
): Promise<ApiListResponse<ArtworkPreview>> {
  const skip = (page - 1) * limit;
  const params = new URLSearchParams({
    skip: String(skip),
    limit: String(limit),
    has_image: "1",
    cors: "1",
  });

  // Si venimos de una sala concreta (?dept=...), filtramos ya en el servidor
  if (department && department !== "all") {
    params.set("department", department);
  }

  const res = await fetch(`${BASE_URL}/artworks?${params}`, { signal });
  if (!res.ok) throw new Error(`No se pudo cargar la galería (${res.status})`);

  const json: CmaListResponseRaw<CmaArtworkRaw> = await res.json();
  const total = json.info.total;

  return {
    pagination: {
      total,
      limit,
      offset: skip,
      total_pages: Math.ceil(total / limit),
      current_page: page,
    },
    data: json.data.map(mapArtworkPreview),
  };
}

// Ficha completa de una obra concreta (/artworks/:id)
export async function getArtworkById(
  id: string,
  signal?: AbortSignal
): Promise<ApiDetailResponse<ArtworkDetail>> {
  // ?cors=1 evita respuestas cacheadas por la CDN del museo sin cabecera CORS (Vary: Origin)
  const res = await fetch(`${BASE_URL}/artworks/${id}?cors=1`, { signal });
  if (!res.ok) {
    if (res.status === 404) throw new Error("Obra no encontrada en el catálogo.");
    throw new Error(`No se pudo cargar la obra (${res.status})`);
  }

  const json: CmaDetailResponseRaw<CmaArtworkRaw> = await res.json();
  return { data: mapArtworkDetail(json.data) };
}

// Ficha del artista (/artists/:id)
export async function getArtistById(
  id: string,
  signal?: AbortSignal
): Promise<ApiDetailResponse<Artist>> {
  const res = await fetch(`${BASE_URL}/creators/${id}?cors=1`, { signal });
  if (!res.ok) {
    if (res.status === 404) throw new Error("Artista no encontrado en el catálogo.");
    throw new Error(`No se pudo cargar la ficha del artista (${res.status})`);
  }

  const json: CmaDetailResponseRaw<CmaCreatorRaw> = await res.json();
  return { data: mapArtist(json.data) };
}

// Consulta el total real de obras con foto de cada sala destacada
export async function getDepartments(
  limit = 6,
  signal?: AbortSignal
): Promise<ApiListResponse<Department>> {
// Rota según el día del mes dando la vuelta al array sin salirse nunca
   const start = new Date().getDate() % FEATURED_DEPARTMENTS.length;
   const selected = Array.from(
     { length: Math.min(limit, FEATURED_DEPARTMENTS.length) },
     (_, i) => FEATURED_DEPARTMENTS[(start + i) % FEATURED_DEPARTMENTS.length]
   );
  const data = await Promise.all(
    selected.map(async (title) => {
      // codidficamos espacios
      const params = new URLSearchParams({
        department: title,
        has_image: "1",
        limit: "1",
        cors: "1",
      })
      const res = await fetch(
        `${BASE_URL}/artworks?${params}`,
        { signal }
      );
      if (!res.ok) {
        throw new Error(`No se pudieron cargar las colecciones (${res.status})`);
      }
      const json: CmaListResponseRaw<CmaArtworkRaw> = await res.json();
      return {
        id: title.toLowerCase().replace(/\s+/g, "-"),
        title,
        usage_count: json.info.total,
      };
    })
  );
  return {
    pagination: {
      total: data.length,
      limit,
      offset: 0,
      total_pages: 1,
      current_page: 1,
    },
    data,
  };
}

// Trae una página distinta cada día usando todo el catálogo (fija durante 24h)
export async function getRandomArtworks(
  limit = 12,
  signal?: AbortSignal
): Promise<ApiListResponse<ArtworkPreview>> {
  
  const totalPages = await getTotalPages(limit, signal);
  // 86_400_000 ms = 1 día -> número entero que sube +1 cada 24h sin reiniciarse al cambiar de mes
  const dayNumber = Math.floor(Date.now() / 86_400_000);
  // Multiplicar por un primo grande salta por todo el catálogo; % totalPages evita salirse y +1 empieza en página 1
  const dailyPage = ((dayNumber * 2654435761) % totalPages) + 1;

  return getArtworks(dailyPage, limit, signal);
}

// petición para saber cuiántas pǵins completas tiene el museo hoy
export async function getTotalPages(
  limit = 12,
  signal?: AbortSignal
): Promise<number> {
  const res = await fetch(`${BASE_URL}/artworks?limit=1&has_image=1&cors=1`, { signal });
  if (!res.ok) throw new Error(`No se pudo consultar el catálogo (${res.status})`);
  const json: CmaListResponseRaw<CmaArtworkRaw> = await res.json();
  return Math.max(1, Math.floor(json.info.total / limit));
}