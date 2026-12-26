import type {
  ApiDetailResponse,
  ApiListResponse,
  Artist,
  ArtworkDetail,
  ArtworkPreview,
  Department,
} from "../types/artwork";

const BASE_URL = "https://api.artic.edu/api/v1";

// Solo pedimos los campos que necesito por obra
const LIST_FIELDS_ARRAY = [
  "id",
  "title",
  "artist_title",
  "date_display",
  "date_start",
  "artwork_type_title",
  "department_title",
  "is_public_domain",
  "image_id",
  "thumbnail",
];

const LIST_FIELDS = LIST_FIELDS_ARRAY.join(",");

// Reutilizamos los campos base con spread (...) y añadimos los del detalle
const DETAIL_FIELDS = [
  ...LIST_FIELDS_ARRAY,
  "artist_id",
  "artist_display",
  "place_of_origin",
  "description",
  "medium_display",
  "dimensions",
  "credit_line",
  "gallery_title",
  "is_on_view",
  "copyright_notice",
  "color",
].join(",");

const ARTIST_FIELDS = [
  "id",
  "title",
  "sort_title",
  "birth_date",
  "death_date",
  "description",
  "agent_type_title",
].join(",");

const DEPARTMENT_FIELDS = [
  "id",
  "title",
  "subtype",
  "usage_count",
].join(",");

// Listado paginado de obras para la galería
export async function getArtworks(
  page = 1,
  limit = 12,
  signal?: AbortSignal
): Promise<ApiListResponse<ArtworkPreview>> {
  const res = await fetch(
    `${BASE_URL}/artworks?page=${page}&limit=${limit}&fields=${LIST_FIELDS}`,
    { signal }
  );
  // fetch no falla solo con 404/500, por eso comprobamos res.ok
  if (!res.ok) throw new Error(`No se pudo cargar la galería (${res.status})`);
  return res.json();
}

// Ficha completa de una obra concreta (/artworks/:id)
export async function getArtworkById(
  id: string,
  signal?: AbortSignal
): Promise<ApiDetailResponse<ArtworkDetail>> {
  const res = await fetch(
    `${BASE_URL}/artworks/${id}?fields=${DETAIL_FIELDS}`,
    { signal }
  );
  if (!res.ok) {
    if (res.status === 404) throw new Error("Obra no encontrada en el catálogo.");
    throw new Error(`No se pudo cargar la obra (${res.status})`);
  }
  return res.json();
}

// Biografía del artista (/artists/:id)
export async function getArtistById(
  id: string,
  signal?: AbortSignal
): Promise<ApiDetailResponse<Artist>> {
  const res = await fetch(
    `${BASE_URL}/artists/${id}?fields=${ARTIST_FIELDS}`,
    { signal }
  );
  if (!res.ok) {
    if (res.status === 404) throw new Error("Artista no encontrado en el catálogo.");
    throw new Error(`No se pudo cargar la ficha del artista (${res.status})`);
  }
  return res.json();
}

// Departamentos para las Colecciones del Día en la portada
export async function getDepartments(
  limit = 12,
  signal?: AbortSignal
): Promise<ApiListResponse<Department>> {
  const res = await fetch(
    `${BASE_URL}/departments?limit=${limit}&fields=${DEPARTMENT_FIELDS}`,
    { signal }
  );
  if (!res.ok) throw new Error(`No se pudieron cargar las colecciones (${res.status})`);
  return res.json();
}