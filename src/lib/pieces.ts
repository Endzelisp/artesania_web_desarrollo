import 'server-only';

import { connection } from 'next/server';
import type { CeramicPiece, PieceImage, PieceStatus, PieceTag } from '../types/ceramic';
import type { PieceImageRow, PieceRow } from '../types/piece-row';
import { getSupabase } from './supabase';

const SHORT_ID_PATTERN = /^[a-z0-9]{6}$/;

const CATALOG_STATUSES: PieceStatus[] = ['active', 'reserved'];
const VISIBLE_STATUSES: PieceStatus[] = ['active', 'reserved', 'paused', 'sold'];

function toPiece(row: PieceRow, images: PieceImageRow[], tags: PieceTag[]): CeramicPiece {
  const mappedImages: PieceImage[] = images.map((image, index) => ({
    url: image.url,
    imagekitFileId: image.imagekit_file_id,
    alt: image.alt ?? `${row.title ?? 'pieza'} — foto ${index + 1}`,
  }));

  return {
    id: row.id,
    shortId: row.short_id,
    title: row.title,
    shortDescription: row.short_description,
    description: row.description,
    quantity: row.quantity,
    dimensions: {
      heightCm: row.height_cm,
      widthCm: row.width_cm,
      depthCm: row.depth_cm,
      diameterCm: row.diameter_cm,
    },
    weightGrams: row.weight_g,
    price: row.price,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    images: mappedImages,
    tags,
  };
}

async function fetchImages(pieceIds: string[]): Promise<Map<string, PieceImageRow[]>> {
  if (pieceIds.length === 0) return new Map();

  const { data, error } = await getSupabase()
    .from('piece_images')
    .select('*')
    .in('piece_id', pieceIds)
    .order('position', { ascending: true });
  if (error) throw new Error(`Error al leer las imágenes: ${error.message}`);

  const map = new Map<string, PieceImageRow[]>();
  for (const image of data ?? []) {
    const list = map.get(image.piece_id) ?? [];
    list.push(image);
    map.set(image.piece_id, list);
  }
  return map;
}

async function fetchTags(pieceIds: string[]): Promise<Map<string, PieceTag[]>> {
  if (pieceIds.length === 0) return new Map();

  const supabase = getSupabase();

  const { data: links, error: linksError } = await supabase
    .from('piece_tags')
    .select('piece_id, tag_id')
    .in('piece_id', pieceIds);
  if (linksError) throw new Error(`Error al leer las etiquetas: ${linksError.message}`);

  const tagIds = [...new Set((links ?? []).map((link) => link.tag_id))];
  if (tagIds.length === 0) return new Map();

  const { data: tags, error: tagsError } = await supabase.from('tags').select('*').in('id', tagIds);
  if (tagsError) throw new Error(`Error al leer las etiquetas: ${tagsError.message}`);

  const tagById = new Map((tags ?? []).map((tag) => [tag.id, tag]));
  const map = new Map<string, PieceTag[]>();
  for (const link of links ?? []) {
    const tag = tagById.get(link.tag_id);
    if (!tag) continue;
    const list = map.get(link.piece_id) ?? [];
    list.push({ id: tag.id, name: tag.name, slug: tag.slug });
    map.set(link.piece_id, list);
  }
  return map;
}

async function hydratePieces(rows: PieceRow[]): Promise<CeramicPiece[]> {
  const ids = rows.map((row) => row.id);
  const [imagesByPiece, tagsByPiece] = await Promise.all([fetchImages(ids), fetchTags(ids)]);
  return rows.map((row) =>
    toPiece(row, imagesByPiece.get(row.id) ?? [], tagsByPiece.get(row.id) ?? [])
  );
}

export async function getAllTags(): Promise<PieceTag[]> {
  await connection();

  const { data, error } = await getSupabase()
    .from('tags')
    .select('*')
    .order('name', { ascending: true });
  if (error) throw new Error(`Error al leer las etiquetas: ${error.message}`);

  return (data ?? []).map((tag) => ({ id: tag.id, name: tag.name, slug: tag.slug }));
}

export async function getCatalogPieces(
  options: { tagSlug?: string } = {}
): Promise<CeramicPiece[]> {
  await connection();

  const supabase = getSupabase();
  const { tagSlug } = options;

  let query = supabase.from('pieces').select('*').in('status', CATALOG_STATUSES);

  if (tagSlug) {
    const { data: tag, error: tagError } = await supabase
      .from('tags')
      .select('id')
      .eq('slug', tagSlug)
      .maybeSingle();
    if (tagError) throw new Error(`Error al leer las etiquetas: ${tagError.message}`);
    if (!tag) return [];

    const { data: links, error: linksError } = await supabase
      .from('piece_tags')
      .select('piece_id')
      .eq('tag_id', tag.id);
    if (linksError) throw new Error(`Error al leer las etiquetas: ${linksError.message}`);

    const pieceIds = (links ?? []).map((link) => link.piece_id);
    if (pieceIds.length === 0) return [];
    query = query.in('id', pieceIds);
  }

  const { data: rows, error } = await query.order('created_at', { ascending: false });
  if (error) throw new Error(`Error al leer el catálogo: ${error.message}`);

  return hydratePieces(rows ?? []);
}

export async function getPieceByShortId(shortId: string): Promise<CeramicPiece | null> {
  await connection();

  if (!SHORT_ID_PATTERN.test(shortId)) return null;

  const { data, error } = await getSupabase()
    .from('pieces')
    .select('*')
    .eq('short_id', shortId)
    .in('status', VISIBLE_STATUSES)
    .maybeSingle();
  if (error) throw new Error(`Error al leer la pieza: ${error.message}`);
  if (!data) return null;

  const pieces = await hydratePieces([data]);
  return pieces[0] ?? null;
}

export async function getWishlistPieces(): Promise<CeramicPiece[]> {
  await connection();

  const { data, error } = await getSupabase()
    .from('pieces')
    .select('*')
    .in('status', VISIBLE_STATUSES)
    .order('created_at', { ascending: false });
  if (error) throw new Error(`Error al leer la lista de deseos: ${error.message}`);

  return hydratePieces(data ?? []);
}

export async function getAdminPieces(): Promise<CeramicPiece[]> {
  await connection();

  const { data, error } = await getSupabase()
    .from('pieces')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw new Error(`Error al leer el listado: ${error.message}`);

  return hydratePieces(data ?? []);
}
