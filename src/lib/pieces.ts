import { MOCK_PIECE_ROWS, MOCK_PIECE_TAG_ROWS, MOCK_TAG_ROWS } from '../data/mock-piece-rows';
import type { CeramicPiece, PieceImage, PieceStatus, PieceTag } from '../types/ceramic';
import type { PieceRow } from '../types/piece-row';

const SHORT_ID_PATTERN = /^[a-z0-9]{6}$/;

const CATALOG_STATUSES: PieceStatus[] = ['active', 'reserved'];
const VISIBLE_STATUSES: PieceStatus[] = ['active', 'reserved', 'paused', 'sold'];

function getTagsForPieceId(pieceId: string): PieceTag[] {
  return MOCK_PIECE_TAG_ROWS.filter((link) => link.piece_id === pieceId).flatMap((link) => {
    const tag = MOCK_TAG_ROWS.find((item) => item.id === link.tag_id);
    return tag ? [{ id: tag.id, name: tag.name, slug: tag.slug }] : [];
  });
}

function toPiece(row: PieceRow, tags: PieceTag[]): CeramicPiece {
  const images: PieceImage[] = [...row.piece_images]
    .sort((a, b) => a.position - b.position)
    .map((image, index) => ({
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
    images,
    tags,
  };
}

function sortByCreatedAtDesc(rows: PieceRow[]): PieceRow[] {
  return [...rows].sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function getAllTags(): Promise<PieceTag[]> {
  return MOCK_TAG_ROWS.map((tag) => ({ id: tag.id, name: tag.name, slug: tag.slug }));
}

export async function getCatalogPieces(
  options: { tagSlug?: string } = {}
): Promise<CeramicPiece[]> {
  // MOCK: replace with a Supabase query (status in ('active','reserved'), order by created_at desc).
  const { tagSlug } = options;

  return sortByCreatedAtDesc(MOCK_PIECE_ROWS)
    .filter((row) => CATALOG_STATUSES.includes(row.status))
    .filter((row) => !tagSlug || getTagsForPieceId(row.id).some((tag) => tag.slug === tagSlug))
    .map((row) => toPiece(row, getTagsForPieceId(row.id)));
}

export async function getPieceByShortId(shortId: string): Promise<CeramicPiece | null> {
  // MOCK: replace with a Supabase query (status != 'draft', filter by short_id).
  if (!SHORT_ID_PATTERN.test(shortId)) return null;

  const row = MOCK_PIECE_ROWS.find(
    (piece) => piece.short_id === shortId && VISIBLE_STATUSES.includes(piece.status)
  );

  return row ? toPiece(row, getTagsForPieceId(row.id)) : null;
}

export async function getWishlistPieces(): Promise<CeramicPiece[]> {
  // Saved pieces stay visible even after they leave the active catalog.
  return sortByCreatedAtDesc(MOCK_PIECE_ROWS)
    .filter((row) => VISIBLE_STATUSES.includes(row.status))
    .map((row) => toPiece(row, getTagsForPieceId(row.id)));
}

export async function getAdminPieces(): Promise<CeramicPiece[]> {
  // MOCK: replace with a Supabase query (all statuses, order by created_at desc).
  return sortByCreatedAtDesc(MOCK_PIECE_ROWS).map((row) => toPiece(row, getTagsForPieceId(row.id)));
}
