import { MOCK_PIECE_ROWS } from '../data/mock-piece-rows';
import type { CeramicPiece, FilterTag, PieceImage } from '../types/ceramic';
import type { PieceRow } from '../types/piece-row';

const SHORT_ID_PATTERN = /^[a-z0-9]{6}$/;

function toPiece(row: PieceRow): CeramicPiece {
  const images: PieceImage[] = [...row.piece_images]
    .sort((a, b) => a.position - b.position)
    .map((image, index) => ({
      url: image.url,
      alt: image.alt ?? `${row.title} — foto ${index + 1}`,
    }));

  return {
    id: row.id,
    shortId: row.short_id,
    title: row.title,
    description: row.description,
    tags: row.tags,
    dimensions: row.dimensions,
    price: row.price,
    createdAt: row.created_at,
    images,
  };
}

export async function getPublishedPieces(
  options: { tag?: FilterTag } = {}
): Promise<CeramicPiece[]> {
  // MOCK: replace with a Supabase query (status = 'published', order by created_at desc).
  // MOCK: with Supabase use .contains('tags', [tag]) when a tag is given.
  const { tag } = options;

  return MOCK_PIECE_ROWS.filter(
    (row) => row.status === 'published' && (!tag || row.tags.includes(tag))
  )
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .map(toPiece);
}

export async function getPieceByShortId(shortId: string): Promise<CeramicPiece | null> {
  // MOCK: replace with a Supabase query (status = 'published', filter by short_id).
  if (!SHORT_ID_PATTERN.test(shortId)) return null;

  const row = MOCK_PIECE_ROWS.find(
    (piece) => piece.short_id === shortId && piece.status === 'published'
  );

  return row ? toPiece(row) : null;
}
